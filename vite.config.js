import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { PAGES } from './scripts/pages.js';
// The demo is one file, so the other pages become sections reached by #links
const demoPages = { name: 'demo-pages', transformIndexHtml: { order: 'pre', handler: (html) => PAGES.reduce(
  (out, p) => out.replaceAll(`href="/${p.slug}/"`, `href="#${p.slug}"`), html)
  .replace('</main>', PAGES.map(p => `<article id="${p.slug}" class="wrap seo demo-page"><h2>${p.h1}</h2>${p.body}</article>`).join('') + '</main>')
  .replaceAll('href="/#make"', 'href="#make"').replace('href="/"', 'href="#main"') } };
export default defineConfig(({ mode }) => mode === 'demo'
  ? { plugins: [react(), demoPages, viteSingleFile()], publicDir: false }
  : { plugins: [react()] });
