import { useEffect, useRef, useState } from 'react';
import { useT } from '../i18n';
import { DEFAULT_EMBLEM } from '../data/templates';
import ganeshaBlessing from '../assets/top-imgs/ganesha-blessing.png';
import ganeshaGolden from '../assets/top-imgs/ganesha-golden-seated.png';
import ganeshaLineArt from '../assets/top-imgs/ganesha-line-art.png';
import dattatreya from '../assets/top-imgs/dattatreya.png';
import vaishnavaSaint from '../assets/top-imgs/vaishnava-saint.png';
import kalashSwastik from '../assets/top-imgs/kalash-swastik.png';

const choices = [
  { id: 'ganesh', label: 'गणपती', category: 'deity', image: DEFAULT_EMBLEM },
  { id: 'ganesha-blessing', label: 'गणपती आशीर्वाद', category: 'deity', image: ganeshaBlessing },
  { id: 'ganesha-golden', label: 'सुवर्ण गणपती', category: 'deity', image: ganeshaGolden },
  { id: 'ganesha-line-art', label: 'गणपती रेखाचित्र', category: 'deity', image: ganeshaLineArt },
  { id: 'dattatreya', label: 'श्री दत्तात्रेय', category: 'deity', image: dattatreya },
  { id: 'vaishnava-saint', label: 'संत प्रतिमा', category: 'deity', image: vaishnavaSaint },
  { id: 'kalash-swastik', label: 'मंगल कलश', category: 'symbol', image: kalashSwastik },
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

        <input ref={fileInput} className="emblem-chooser-file" type="file" accept="image/*"
          aria-label={t('स्वतःचे चित्र अपलोड करा')} onChange={upload} />
        {error && <p className="emblem-chooser-error" role="alert">{t(error)}</p>}

        <nav className="emblem-chooser-categories" aria-label={t('चित्र प्रकार')}>
          {categories.map(item => <button key={item.id} type="button" aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}>{t(item.label)}</button>)}
        </nav>

        <div className="emblem-chooser-grid">
          <button type="button" className="emblem-choice emblem-upload-choice"
            aria-label={t('स्वतःचे चित्र अपलोड करा')} onClick={() => fileInput.current?.click()}>
            <span className="emblem-choice-image">
              <span className="emblem-upload-symbol" aria-hidden="true">+</span>
              <span className="emblem-upload-label">{t('चित्र निवडा')}</span>
            </span>
          </button>
          {visibleChoices.map(choice => (
            <button key={choice.id} type="button" className="emblem-choice"
              aria-label={t(choice.label)} aria-pressed={currentImage === choice.image}
              onClick={() => { onSelect(choice.image); onClose(); }}>
              <span className="emblem-choice-image"><img src={choice.image} alt="" />
                {currentImage === choice.image && <span className="emblem-choice-check" aria-hidden="true">✓</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}