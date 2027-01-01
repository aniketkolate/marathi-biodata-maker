import { useT } from './i18n';
import { createPortal, flushSync } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { TEMPLATES } from './data/templates';
import { fresh, withSample, useBiodata } from './hooks/useBiodata';
import { exportPage } from './utils/export';
const demo = withSample(fresh());
const INITIAL_DATA = JSON.stringify(fresh());
const go = (id) => document.getElementById(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
export default function App() {
  const { data, setData, set, editFields } = useBiodata();
  const [previewData, setPreviewData] = useState(data);
  const { t } = useT();
  const page = useRef(null);
  const [status, setStatus] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [selectionAnimation, setSelectionAnimation] = useState(0);
  const scrollAfterSelection = useRef(false);
  const templateDialog = useRef(null);
  const template = TEMPLATES.find(t => t.id === data.template) || TEMPLATES[0];
  const empty = !data.sections.some(s => s.fields.some(f => f.value.trim()));
  const hasSessionChanges = JSON.stringify(data) !== INITIAL_DATA;
  useEffect(() => {
    const timer = setTimeout(() => setPreviewData(data), 350);
    return () => clearTimeout(timer);
  }, [data]);
  useEffect(() => {
    if (!hasSessionChanges) return;
    const warnBeforeLeave = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    const resetSession = () => {
      const clean = fresh();
      setData(clean);
      setPreviewData(clean);
    };
    const resetRestoredPage = (event) => {
      if (event.persisted) resetSession();
    };
    window.addEventListener('beforeunload', warnBeforeLeave);
    window.addEventListener('pagehide', resetSession);
    window.addEventListener('pageshow', resetRestoredPage);
    return () => {
      window.removeEventListener('beforeunload', warnBeforeLeave);
      window.removeEventListener('pagehide', resetSession);
      window.removeEventListener('pageshow', resetRestoredPage);
    };
  }, [hasSessionChanges, setData]);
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
    scrollAfterSelection.current = true;
    set({ template: selected.id });
    setViewing(null);
    setSelectionAnimation(animation => animation + 1);
  };
  const finishSelectionAnimation = () => {
    if (!scrollAfterSelection.current) return;
    scrollAfterSelection.current = false;
    requestAnimationFrame(() => go('fill-details'));
  };
  const download = async (type) => {
    setStatus(t('तयार होत आहे…'));
    flushSync(() => setPreviewData(data));
    try { await exportPage(page.current, type); setStatus(''); }
    catch { setStatus(t('डाउनलोड झाले नाही. पुन्हा प्रयत्न करा.')); }
  };
  return (
    <>
      {createPortal(['samai', 'kamalpushpa', 'vakratunda'].map(id =>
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
            <div className="template-thumb">
              <button type="button" className="template-select" aria-pressed={d.id === template.id}
                aria-label={t(d.id === template.id ? 'निवडलेले' : 'निवडा')} disabled={d.id === template.id}
                onClick={() => selectTemplate(d)}>
                <Preview data={demo} template={d} />
              </button>
              {d.id === template.id && (
                <div className="selected-overlay" aria-hidden="true">
                  <svg className="selected-tick" viewBox="0 0 24 24">
                    <path key={selectionAnimation} d="m4 12.5 5.5 5.5L20 6" onAnimationEnd={finishSelectionAnimation} />
                  </svg>
                  <span className="selected-label">{t('निवडलेले')}</span>
                </div>
              )}
            </div>
            <div className="template-actions">
              <button type="button" className="view-template" aria-label={t('पाहा')} onClick={() => setViewing(d)}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10s2.9-5 8-5 8 5 8 5-2.9 5-8 5-8-5-8-5Z"/><circle cx="10" cy="10" r="2.2"/></svg>
                <span>{t('पाहा')}</span>
              </button>
            </div>
          </article>))}</div>
        <dialog ref={templateDialog} className="template-dialog" aria-label={t('डिझाइन पूर्वावलोकन')}
          onCancel={() => setViewing(null)} onClose={() => setViewing(null)}
          onClick={e => { if (e.target === e.currentTarget) setViewing(null); }}>
          {viewing && <>
            <div className="template-dialog-heading">
              <div><p className="template-eyebrow">{t('डिझाइन पूर्वावलोकन')}</p></div>
              <button type="button" className="close-dialog" aria-label={t('बंद करा')} onClick={() => setViewing(null)}>×</button>
            </div>
            <div className="template-dialog-preview"><Preview data={demo} template={viewing} /></div>
            <div className="template-dialog-actions">
              <button type="button" className="view-template" onClick={() => setViewing(null)}>{t('परत जा')}</button>
              <button type="button" className="select-template" onClick={() => selectTemplate(viewing)}>{t('निवडा')}</button>
            </div>
          </>}
        </dialog>
        <div id="fill-details" className="workspace-heading">
          <div><p className="template-eyebrow">{t('तुमच्या खास दिवसासाठी')}</p><h2>{t('तुमची माहिती भरा')}</h2></div>
          <p>{t('माहिती तुमच्याच डिव्हाइसवर राहते.')}</p>
        </div>
        <div className="work">
          <div>
            <Editor data={data} set={set} editFields={editFields} />
            {hasSessionChanges && <p className="preview-hint" role="status">{t('तुमची माहिती फक्त या सत्रासाठी जतन केली आहे. वेबसाइट सोडल्यावर ती पुसली जाईल.')}</p>}
            <div className="tools">
              <button onClick={() => setData(withSample)}>{t('नमुना भरा')}</button>
              <button onClick={() => { if (confirming) setData({ ...fresh(), template: data.template }); setConfirming(!confirming); }} onBlur={() => setConfirming(false)}>{confirming ? t('नक्की पुसायचे?') : t('सर्व पुसा')}</button>
            </div>
          </div>
          <aside id="preview" className="card preview-panel">
            <div className="preview-heading">
              <div><p className="section-kicker">{t('लाइव्ह पूर्वावलोकन')}</p></div>
              <span className="preview-live"><i />{t('लाइव्ह')}</span>
            </div>
            <Preview ref={page} data={previewData} template={template} />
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
