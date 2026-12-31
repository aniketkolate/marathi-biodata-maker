import { useSyncExternalStore } from 'react';
import en from './en.json';
const KEY = 'site-lang';
const listeners = new Set();
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
let lang = read() || 'en';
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
  if (!read()) {
    try { localStorage.setItem(KEY, 'en'); } catch { /* storage blocked */ }
  }
  apply();
  addEventListener('pageshow', () => { lang = read() || 'en'; apply(); listeners.forEach((l) => l()); });
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
}
