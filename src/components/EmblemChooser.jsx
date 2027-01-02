import { useEffect, useRef, useState } from 'react';
import { useT } from '../i18n';
import { DEFAULT_EMBLEM } from '../data/templates';

const symbolImage = (symbol) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="#fff9e9" stroke="#e8c987" stroke-width="3"/><text x="100" y="105" dominant-baseline="middle" text-anchor="middle" font-family="serif" font-size="78" fill="#a84e12">${symbol}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const choices = [
  { id: 'ganesh', label: 'गणपती', category: 'deity', image: DEFAULT_EMBLEM },
  { id: 'om', label: 'ॐ', category: 'symbol', image: symbolImage('ॐ') },
  { id: 'shri', label: 'श्री', category: 'symbol', image: symbolImage('श्री') },
  { id: 'swastik', label: 'स्वस्तिक', category: 'symbol', image: symbolImage('卐') },
  { id: 'mangal', label: 'शुभचिन्ह', category: 'symbol', image: symbolImage('॥') },
];

const categories = [
  { id: 'all', label: 'सर्व' },
  { id: 'deity', label: 'देवता' },
  { id: 'symbol', label: 'चिन्ह' },
];

export default function EmblemChooser({ open, currentImage, error, onClose, onSelect, onUpload }) {
  const { t } = useT();
  const dialog = useRef(null);
  const fileInput = useRef(null);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open) {
      setCategory('all');
      if (!element.open) element.showModal();
    } else if (element.open) element.close();
  }, [open]);

  const upload = async (event) => {
    if (await onUpload(event)) onClose();
  };
  const visibleChoices = category === 'all' ? choices : choices.filter(choice => choice.category === category);

  return (
    <dialog ref={dialog} className="emblem-chooser" aria-label={t('चित्र व चिन्ह निवडा')}
      onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="emblem-chooser-content">
        <header className="emblem-chooser-heading">
          <div>
            <span className="emblem-chooser-mark" aria-hidden="true">✦</span>
            <div><h2>{t('चित्र व चिन्ह निवडा')}</h2><p>{t('तुमच्या बायोडाट्यासाठी एक चित्र निवडा')}</p></div>
          </div>
          <button type="button" className="emblem-chooser-close" aria-label={t('बंद करा')} onClick={onClose}>×</button>
        </header>

        <div className="emblem-chooser-upload">
          <input ref={fileInput} className="emblem-chooser-file" type="file" accept="image/*"
            aria-label={t('स्वतःचे चित्र अपलोड करा')} onChange={upload} />
          <span className="emblem-upload-plus" aria-hidden="true">+</span>
          <div><strong>{t('तुमचे चित्र येथे नाही?')}</strong><span>{t('स्वतःचे चित्र अपलोड करा')}</span></div>
          <button type="button" onClick={() => fileInput.current?.click()}>{t('चित्र निवडा')}</button>
        </div>
        {error && <p className="emblem-chooser-error" role="alert">{t(error)}</p>}

        <nav className="emblem-chooser-categories" aria-label={t('चित्र प्रकार')}>
          {categories.map(item => <button key={item.id} type="button" aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}>{t(item.label)}</button>)}
        </nav>

        <div className="emblem-chooser-grid">
          {visibleChoices.map(choice => (
            <button key={choice.id} type="button" className="emblem-choice"
              aria-pressed={currentImage === choice.image} onClick={() => { onSelect(choice.image); onClose(); }}>
              <span className="emblem-choice-image"><img src={choice.image} alt="" />
                {currentImage === choice.image && <span className="emblem-choice-check" aria-hidden="true">✓</span>}
              </span>
              <span className="emblem-choice-label">{t(choice.label)}</span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}