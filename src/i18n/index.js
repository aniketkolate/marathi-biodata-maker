import en from './en.json';

export function useT() {
  return { ui: 'en', t: (mr) => en[mr] || mr };
}

export function initLanguage() {
  document.documentElement.lang = 'en';
}
