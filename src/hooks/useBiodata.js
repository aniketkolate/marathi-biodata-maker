import { useEffect, useState } from 'react';
import { SECTIONS, MANTRAS } from '../data/fields';
const KEY = 'marathi-biodata-v1';
export const fresh = () => ({ sections: structuredClone(SECTIONS), template: 'paithani',
  mantra: MANTRAS[0], title: 'परिचय पत्र', photo: '', emblem: '', bg: '', shape: 'square' });
export const withSample = (d) => ({ ...d, sections: d.sections.map(s => ({ ...s, fields: s.fields.map(x => ({ ...x, value: x.value || x.sample || '' })) })) });
export function useBiodata() {
  const [data, setData] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      const restored = { ...fresh(), ...saved };
      if (restored.shape !== 'circle' && restored.shape !== 'square') restored.shape = 'square';
      return restored;
    } catch { return fresh(); }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ } }, [data]);
  const set = (patch) => setData(d => ({ ...d, ...patch }));
  const editFields = (sid, fn) => setData(d => ({ ...d, sections: d.sections.map(s => s.id === sid ? { ...s, fields: fn(s.fields) } : s) }));
  return { data, setData, set, editFields };
}
