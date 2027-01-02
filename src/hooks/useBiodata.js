import { useState } from 'react';
import { SECTIONS } from '../data/fields';
const KEY = 'marathi-biodata-v1';
try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
export const fresh = () => ({ sections: structuredClone(SECTIONS), template: 'suvarna',
  mantra: '॥ श्री गणेशाय नमः ॥', title: 'परिचयपत्र', photo: '', emblem: null, bg: '', shape: 'square' });
export const withSample = (d) => ({ ...d, sections: d.sections.map(s => ({ ...s, fields: s.fields.map(x => ({ ...x, value: x.value || x.sample || '' })) })) });
export function useBiodata() {
  const [data, setData] = useState(fresh);
  const set = (patch) => setData(d => ({ ...d, ...patch }));
  const editFields = (sid, fn) => setData(d => ({ ...d, sections: d.sections.map(s => s.id === sid ? { ...s, fields: fn(s.fields) } : s) }));
  return { data, setData, set, editFields };
}
