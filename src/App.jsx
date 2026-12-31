import { useT } from './i18n';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { TEMPLATES } from './data/templates';
import { fresh, withSample, useBiodata } from './hooks/useBiodata';
import { exportPage } from './utils/export';
const demo = withSample(fresh());
const go = (id) => document.getElementById(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
export default function App() {
  const { data, setData, set, editFields } = useBiodata();
  const { t, ui } = useT();
  const tr = t;
  const page = useRef(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) first.current = false; else set({ lang: ui }); }, [ui]);
  const [status, setStatus] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [viewing, setViewing] = useState(null);
  const templateDialog = useRef(null);
  const template = TEMPLATES.find(t => t.id === data.template) || TEMPLATES[0];
  const empty = !data.sections.some(s => s.fields.some(f => f.value.trim()));
  const shown = empty ? { ...withSample(data) } : data;
  useEffect(() => {
    const dialog = templateDialog.current;
    if (!viewing || !dialog) return;
    const scrollY = window.scrollY;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('template-dialog-open');
    document.body.classList.add('template-dialog-open');
    document.body.style.setProperty('--template-dialog-scroll-top', `-${scrollY}px`);
    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('template-dialog-open');
      document.body.classList.remove('template-dialog-open');
      document.body.style.removeProperty('--template-dialog-scroll-top');
      window.scrollTo(0, scrollY);
    };
  }, [viewing]);
  const selectTemplate = (selected) => {
    set({ template: selected.id, accent: '' });
    setViewing(null);
  };
  const download = async (type) => {
    setStatus(t('तयार होत आहे…'));
    try { await exportPage(page.current, type); setStatus(''); }
    catch { setStatus(t('डाउनलोड झाले नाही. पुन्हा प्रयत्न करा.')); }
  };
  return (
    <>
      {createPortal(['suvarna', 'paithani', 'raat'].map(id =>
        <div key={id}><Preview data={demo} template={TEMPLATES.find(t => t.id === id)} /></div>), document.getElementById('fan'))}
      <section id="make" className="wrap">
        <div className="template-heading">
          <div>
            <p className="template-eyebrow">{t('तुमच्या खास दिवसासाठी')}</p>
            <h2>{t('आवडते डिझाइन निवडा')}</h2>
            <p>{t('प्रत्येक डिझाइन पाहा आणि तुमच्या आवडीचे निवडा.')}</p>
          </div>
          <span className="template-count">{TEMPLATES.length} {t('सुंदर डिझाइन्स')}</span>
        </div>
        <div className="gallery">{TEMPLATES.map(d => (
          <article className={`template-card${d.id === template.id ? ' is-selected' : ''}`} key={d.id}>
            <div className="template-thumb" inert=""><Preview data={demo} template={d} /></div>
            <div className="template-card-info">
              <h3>{t(d.name)}</h3>
              {d.id === template.id && <span className="selected-label">{t('निवडलेले')}</span>}
            </div>
            <div className="template-actions">
              <button type="button" className="view-template" onClick={() => setViewing(d)}>{t('पाहा')}</button>
              <button type="button" className="select-template" aria-pressed={d.id === template.id} onClick={() => selectTemplate(d)}>{t('निवडा')}</button>
            </div>
          </article>))}</div>
        <dialog ref={templateDialog} className="template-dialog" aria-label={viewing ? t(viewing.name) : undefined}
          onCancel={() => setViewing(null)} onClose={() => setViewing(null)}
          onClick={e => { if (e.target === e.currentTarget) setViewing(null); }}>
          {viewing && <>
            <div className="template-dialog-heading">
              <div><p className="template-eyebrow">{t('डिझाइन पूर्वावलोकन')}</p><h2>{t(viewing.name)}</h2></div>
              <button type="button" className="close-dialog" aria-label={t('बंद करा')} onClick={() => setViewing(null)}>×</button>
            </div>
            <div className="template-dialog-preview"><Preview data={demo} template={viewing} /></div>
            <div className="template-dialog-actions">
              <button type="button" className="view-template" onClick={() => setViewing(null)}>{t('परत जा')}</button>
              <button type="button" className="select-template" onClick={() => selectTemplate(viewing)}>{t('निवडा')}</button>
            </div>
          </>}
        </dialog>
        <div className="workspace-heading">
          <div><p className="template-eyebrow">{t('तुमच्या खास दिवसासाठी')}</p><h2>{t('तुमची माहिती भरा')}</h2></div>
          <p>{t('माहिती तुमच्याच डिव्हाइसवर राहते.')}</p>
        </div>
        <div className="work">
          <div>
            <Editor data={data} set={set} editFields={editFields} />
            <div className="tools">
              <button onClick={() => setData(withSample)}>{t('नमुना भरा')}</button>
              <button onClick={() => { if (confirming) setData(fresh()); setConfirming(!confirming); }} onBlur={() => setConfirming(false)}>{confirming ? t('नक्की पुसायचे?') : t('सर्व पुसा')}</button>
            </div>
          </div>
          <aside id="preview" className="card preview-panel">
            <div className="preview-heading">
              <div><p className="section-kicker">{t('लाइव्ह पूर्वावलोकन')}</p><h3>{t(template.name)}</h3></div>
              <span className="preview-live"><i />{t('लाइव्ह')}</span>
            </div>
            <div className="tools preview-settings">
              <label>{t('रंग')} <input type="color" value={data.accent || template.accent} onChange={e => set({ accent: e.target.value })} /></label>
              <label>{t('अक्षर')} <input type="range" min="13" max="20" value={data.size} onChange={e => set({ size: +e.target.value })} /></label>
              <label>{t('लेबल')} <select value={data.lang} onChange={e => set({ lang: e.target.value })}><option value="mr">मराठी</option><option value="en">English</option></select></label>
            </div>
            <Preview ref={page} data={shown} template={template} />
            {empty && <p className="preview-hint">{t('हा नमुना आहे. माहिती भरल्यावर डाउनलोड सुरू होईल.')}</p>}
            <div className="tools download-actions">
              <button className="primary" disabled={empty} onClick={() => download('pdf')}>{t('PDF डाउनलोड')}</button>
              <button className="primary" disabled={empty} onClick={() => download('png')}>{t('इमेज डाउनलोड')}</button>
              <span role="status">{status}</span>
            </div>
          </aside>
        </div>
      </section>
      <nav className="dock" aria-label="जलद दुवे"><button onClick={() => go('make')}>{t('डिझाइन')}</button><button className="gold" onClick={() => go('preview')}>{t('पहा आणि डाउनलोड करा')}</button></nav>
    </>
  );
}
