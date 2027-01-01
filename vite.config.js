import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { PAGES } from './scripts/pages.js';
// The demo is one file, so the other pages become sections reached by #links
const demoPages = { name: 'demo-pages', transformIndexHtml: { order: 'pre', handler: (html) => {
  let out = html.replace('</main>', PAGES.map(p => `<article id="${p.slug.replace('/', '-')}" class="wrap seo demo-page"><h2 data-en="${p.en}">${p.h1}</h2>${p.body}</article>`).join('') + '</main>');
  for (const p of PAGES) out = out.replaceAll(`href="/${p.slug}/"`, `href="#${p.slug.replace('/', '-')}"`);
  return out.replaceAll('href="/#make"', 'href="#make"').replace('href="/"', 'href="#main"');
} } };
const codespacesDevManifest = {
  name: 'codespaces-dev-manifest',
  apply: 'serve',
  transformIndexHtml(html) {
    if (process.env.CODESPACES !== 'true') return html;
    return html.replace(/<link rel="manifest" href="[^"]+">\s*/, '');
  },
};
export default defineConfig(({ mode }) => mode === 'demo'
  ? { plugins: [react(), demoPages, codespacesDevManifest, viteSingleFile()], publicDir: false }
  : { plugins: [react(), codespacesDevManifest] });
