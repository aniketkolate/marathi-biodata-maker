import { useSyncExternalStore } from 'react';
import en from './en.json';
const KEY = 'site-lang';
const listeners = new Set();
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
let lang = read() || 'mr';
function apply() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach((el) => {
    el.dataset.mr ??= el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.mr;
  });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
}
export function setLang(next) {
  lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* storage blocked */ }
  apply();
  listeners.forEach((l) => l());
}
export function useT() {
  const ui = useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => lang);
  return { ui, t: (mr) => (ui === 'en' && en[mr]) || mr };
}
export function initLanguage() {
  apply();
  addEventListener('pageshow', () => { lang = read() || 'mr'; apply(); listeners.forEach((l) => l()); });
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const marathi = (navigator.languages || [navigator.language]).some((l) => l?.toLowerCase().startsWith('mr'));
  let asked = false;
  try { asked = !!localStorage.getItem('lang-asked'); localStorage.setItem('lang-asked', '1'); } catch { /* storage blocked */ }
  if (read() || marathi || asked) return;
  // Suggest rather than switch, so search engines keep seeing the Marathi page
  const bar = document.createElement('aside');
  bar.className = 'lang-bar';
  bar.innerHTML = '<span lang="en">Would you like this site in English?</span><button data-l="en">View in English</button><button data-l="mr">मराठीत पहा</button>';
  bar.addEventListener('click', (e) => { if (e.target.dataset.l) { setLang(e.target.dataset.l); bar.remove(); } });
  document.body.prepend(bar);
}
