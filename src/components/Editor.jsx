import { useT } from '../i18n';
import { useRef, useState } from 'react';
import { MANTRAS, marathiSample, marathiSampleValue, marathiTitle } from '../data/fields';
import { resolveEmblem } from '../data/templates';
import { readPhoto } from '../utils/export';
import TransliterationInput from './TransliterationInput';
import EmblemChooser from './EmblemChooser';
export default function Editor({ data, set, editFields, template }) {
  const { t } = useT();
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const photoInput = useRef(null);
  const [emblemChooserOpen, setEmblemChooserOpen] = useState(false);
  const s = data.sections[step];
  const emblem = resolveEmblem(data, template);
  const key = 'mr';
  const all = data.sections.flatMap(x => x.fields).filter(f => !f.hidden);
  const done = Math.round(100 * all.filter(f => f.value.trim()).length / (all.length || 1));
  const move = (i) => editFields(s.id, l => { const n = [...l]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; return n; });
  const onPhoto = async (e, name = 'photo', max, type) => {
    const input = e.currentTarget;
    const file = input.files[0];
    if (!file) return;
    input.value = '';
    try {
      const photo = await readPhoto(file, max, type);
      set(name === 'photo' ? { photo, shape: 'square' } : { [name]: photo });
      setError('');
      return true;
    }
    catch { setError('हा फोटो वाचता आला नाही. JPG किंवा PNG निवडा.'); return false; }
  };
  return (
    <div className="card editor">
      <div className="editor-heading">
        <div><p className="section-kicker">{t('बायोडाटा तयार करा')}</p><h3>{s.mr}</h3><p>{t('माहिती भरा आणि बदल लगेच पाहा.')}</p></div>
        <span className="step-count">{step + 1} / {data.sections.length}</span>
      </div>
      <div className="meter">
        <div><span>{t('तुमचा बायोडाटा')} {done}% {t('पूर्ण')}</span><strong>{done}%</strong></div>
        <progress max="100" value={done} />
      </div>
      <div className="tabs">{data.sections.map((x, i) => <button key={x.id} aria-pressed={i === step} onClick={() => setStep(i)}>
        <span className="tab-number">0{i + 1}</span><span>{x.mr}</span>
      </button>)}</div>
      {step === 0 && (
        <div className="extras">
          <div className="image-options">
            <section className="image-option">
              <h4>{t('वरती देवाचे चित्र / लोगो')}</h4>
              <div className="image-dropzone emblem-dropzone">
                {emblem
                  ? <img src={emblem} alt={t('वरती देवाचे चित्र / लोगो')} />
                  : <span className="image-empty">{t('+ चित्र जोडा')}</span>}
                <div className="image-actions">
                  <button type="button" className="image-change" onClick={() => { setError(''); setEmblemChooserOpen(true); }}>
                    {emblem ? t('चित्र बदला') : t('+ चित्र जोडा')}
                  </button>
                  {emblem && <button type="button" className="image-remove" aria-label={t('वरती देवाचे चित्र / लोगो काढा')}
                    title={t('वरती देवाचे चित्र / लोगो काढा')} onClick={() => set({ emblem: '' })}>{t('काढा')} <span aria-hidden="true">×</span></button>}
                </div>
              </div>
            </section>
            <section className="image-option">
              <h4>{t('बायोडाटा फोटो')}</h4>
              <div className="image-dropzone portrait-dropzone">
                <input ref={photoInput} className="image-file" type="file" accept="image/*" aria-label={t('बायोडाटा फोटो')}
                  onChange={onPhoto} />
                {data.photo
                  ? <img src={data.photo} alt={t('निवडलेला फोटो')} />
                  : <span className="image-empty">{t('+ फोटो जोडा')}</span>}
                <div className="image-actions">
                  <button type="button" className="image-change" onClick={() => photoInput.current?.click()}>
                    {data.photo ? t('फोटो बदला') : t('+ फोटो जोडा')}
                  </button>
                  {data.photo && <button type="button" className="image-remove" aria-label={t('फोटो काढा')}
                    title={t('फोटो काढा')} onClick={() => set({ photo: '' })}>{t('काढा')} <span aria-hidden="true">×</span></button>}
                </div>
                {data.photo && <label className="shape-select">{t('फोटोचा आकार')}<select value={data.shape} onChange={e => set({ shape: e.target.value })}>
                  <option value="square">{t('चौकोनी')}</option><option value="circle">{t('गोल')}</option></select></label>}
              </div>
            </section>
          </div>
          <div className="editor-settings">
            <label>{t('मंत्र')}<select value={data.mantra} onChange={e => set({ mantra: e.target.value })}>
              {MANTRAS.map(m => <option key={m} value={m}>{m || t('काहीही नाही')}</option>)}</select></label>
            <label>{t('शीर्षक')}<TransliterationInput value={marathiTitle(data.title)} onChange={title => set({ title })} /></label>
          </div>
          <div className="background-upload">
            <label>{t('स्वतःचे बॅकग्राउंड डिझाइन')}<input type="file" accept="image/*" onChange={e => onPhoto(e, 'bg', 1400, 'image/jpeg')} /></label>
            {data.bg && <button type="button" onClick={() => set({ bg: '' })}>{t('काढा')}</button>}
          </div>
          {error && <p role="alert">{t(error)}</p>}
        </div>
      )}
      <div className="fields">
        {s.fields.map((f, i) => {
          const patch = (p) => editFields(s.id, l => l.map(x => x.id === f.id ? { ...x, ...p } : x));
          return (
            <div className={`field${f.hidden ? ' is-hidden' : ''}`} key={f.id}>
              <div className="field-head">
                <TransliterationInput className="name" aria-label="रकान्याचे नाव" value={f[key]} onChange={value => patch({ [key]: value })} />
                <div className="field-actions">
                  {i > 0 && <button aria-label="वर हलवा" title="वर हलवा" onClick={() => move(i)}>↑</button>}
                  <button type="button" aria-label={`${t(f.hidden ? 'दाखवा' : 'लपवा')} ${f[key]}`} title={t(f.hidden ? 'दाखवा' : 'लपवा')}
                    aria-pressed={!!f.hidden} onClick={() => patch({ hidden: !f.hidden })}>{t(f.hidden ? 'दाखवा' : 'लपवा')}</button>
                </div>
              </div>
              <TransliterationInput className="field-value" aria-label={f[key]} placeholder={marathiSample(f)} value={marathiSampleValue(f)} onChange={value => patch({ value })} />
            </div>
          );
        })}
      </div>
      <div className="steps">
        <button onClick={() => editFields(s.id, l => [...l, { id: crypto.randomUUID(), mr: 'नवीन रकाना', en: 'New field', value: '', hidden: false }])}>{t('+ रकाना जोडा')}</button>
        {step > 0 && <button onClick={() => setStep(step - 1)}>{t('मागे')}</button>}
        {step < data.sections.length - 1 && <button className="primary" onClick={() => setStep(step + 1)}>{t('पुढे')}: {data.sections[step + 1].mr}</button>}
      </div>
      <EmblemChooser open={emblemChooserOpen} currentImage={emblem} error={error}
        onClose={() => setEmblemChooserOpen(false)} onSelect={image => { set({ emblem: image }); setError(''); }}
        onUpload={event => onPhoto(event, 'emblem', 500, 'image/png')} />
    </div>
  );
}
