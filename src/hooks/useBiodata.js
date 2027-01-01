import { useEffect, useState } from 'react';
import { SECTIONS, MANTRAS, marathiSampleValue, marathiTitle } from '../data/fields';
const KEY = 'marathi-biodata-v1';
export const fresh = () => ({ sections: structuredClone(SECTIONS), template: 'suvarna',
  mantra: '', title: 'परिचयपत्र', photo: '', emblem: '', bg: '', shape: 'square' });
export const withSample = (d) => ({ ...d, sections: d.sections.map(s => ({ ...s, fields: s.fields.map(x => ({ ...x, value: x.value || x.sample || '' })) })) });
export function useBiodata() {
  const [data, setData] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      const defaults = fresh();
      const restored = { ...defaults, ...saved };
      restored.title = marathiTitle(restored.title);
      if (Array.isArray(restored.sections)) {
        restored.sections = restored.sections.map(section => {
          const defaultSection = defaults.sections.find(item => item.id === section.id);
          if (!defaultSection || !Array.isArray(section.fields)) return section;
          return {
            ...section,
            fields: section.fields.map(field => {
              const defaultField = defaultSection.fields.find(item => item.id === field.id);
              if (!defaultField) return field;
              return {
                ...field,
                sample: defaultField.sample,
                value: marathiSampleValue(field),
              };
            }),
          };
        });
      }
      if (restored.shape !== 'circle' && restored.shape !== 'square') restored.shape = 'square';
      return restored;
    } catch { return fresh(); }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ } }, [data]);
  const set = (patch) => setData(d => ({ ...d, ...patch }));
  const editFields = (sid, fn) => setData(d => ({ ...d, sections: d.sections.map(s => s.id === sid ? { ...s, fields: fn(s.fields) } : s) }));
  return { data, setData, set, editFields };
}
