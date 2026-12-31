// Generates guide pages, robots.txt and sitemap.xml into public/
import { mkdirSync, writeFileSync, readFileSync, appendFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const SITE = 'https://freemarathibiodatamaker.vercel.app';
const table = (rows) => `<table>${rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`;
import { POSTS } from './blog.js';
import AboutPage from '../src/pages/AboutPage.js';
import BlogPage from '../src/pages/BlogPage.js';
import ContactPage from '../src/pages/ContactPage.js';
import GuidesPage from '../src/pages/GuidesPage.js';
const renderPage = (Page, props = {}) => renderToStaticMarkup(createElement(Page, props));
export const PAGES = [
  { slug: 'marathi-biodata-format-for-boy', title: 'मुलाचा लग्नाचा बायोडाटा नमुना | Marathi Biodata Format for Boy',
    desc: 'मुलासाठी मराठी लग्न बायोडाटा नमुना, महत्त्वाचे रकाने आणि लिहिण्याच्या टिप्स.', h1: 'मुलासाठी लग्नाचा बायोडाटा नमुना (Marathi Biodata Format for Boy)',
    body: `<p>मुलाच्या बायोडाट्यात शिक्षण, नोकरी किंवा व्यवसाय आणि राहण्याचे ठिकाण स्पष्ट लिहा.</p>${table([['नाव','चि. अमित रमेश देशमुख'],['जन्म तारीख','५ जून १९९५'],['उंची','५ फूट ९ इंच'],['शिक्षण','B.Com, MBA'],['नोकरी','बँक अधिकारी, नाशिक'],['वडील','श्री. रमेश देशमुख (शेती)'],['आई','सौ. मंगल देशमुख'],['पत्ता','गंगापूर रोड, नाशिक']])}<h2>टिप्स</h2><ul><li>पदाचे आणि कंपनीच्या शहराचे नाव लिहा.</li><li>शेती किंवा स्वतःचे घर असल्यास थोडक्यात नमूद करा.</li><li>साध्या पार्श्वभूमीचा अलीकडचा फोटो वापरा.</li></ul>` },
  { slug: 'marathi-biodata-format-for-girl', title: 'मुलीचा लग्नाचा बायोडाटा नमुना | Marathi Biodata Format for Girl',
    desc: 'मुलीसाठी मराठी लग्न बायोडाटा नमुना आणि माहिती सुरक्षितपणे शेअर करण्याच्या टिप्स.', h1: 'मुलीसाठी लग्नाचा बायोडाटा नमुना (Marathi Biodata Format for Girl)',
    body: `<p>मुलीच्या बायोडाट्यात शिक्षण, काम, आवडी आणि अपेक्षा मोजक्या शब्दांत मांडा.</p>${table([['नाव','कु. प्रिया संजय कुलकर्णी'],['जन्म तारीख','१८ ऑगस्ट १९९७'],['उंची','५ फूट ३ इंच'],['शिक्षण','M.Sc. (Microbiology)'],['नोकरी','रिसर्च असिस्टंट, पुणे'],['छंद','वाचन, गायन'],['अपेक्षा','सुशिक्षित व समजूतदार'],['संपर्क','पालकांचा मोबाईल नंबर']])}<h2>गोपनीयता टिप्स</h2><ul><li>स्वतःऐवजी पालकांचा संपर्क क्रमांक द्या.</li><li>पूर्ण पत्त्याऐवजी परिसर आणि शहर लिहा.</li><li>बायोडाटा फक्त ओळखीच्या किंवा विश्वासू व्यक्तींना पाठवा.</li></ul>` },
  { slug: 'how-to-make-marathi-biodata', title: 'लग्नाचा बायोडाटा कसा बनवावा? | How to Make Marathi Biodata',
    desc: 'मराठी लग्न बायोडाटा बनवण्याच्या सोप्या पायऱ्या, आवश्यक माहिती आणि टाळायच्या चुका.', h1: 'लग्नाचा बायोडाटा कसा बनवावा?',
    body: renderPage(GuidesPage) },
];
const MAIL = 'contact@freemarathibiodatamaker.vercel.app';
const info = (slug, h1, desc, body) => ({ slug, h1, desc, body, title: `${h1} | Free Marathi Biodata Maker` });
PAGES.push(
  info('about', 'आमच्याविषयी (About Us)', 'मोफत मराठी बायोडाटा मेकरबद्दल माहिती.', renderPage(AboutPage)),
  info('contact', 'संपर्क (Contact Us)', 'मोफत मराठी बायोडाटा मेकरशी संपर्क साधा.', renderPage(ContactPage)),
  info('privacy-policy', 'गोपनीयता धोरण (Privacy Policy)', 'तुमची बायोडाटा माहिती कशी हाताळली जाते.', `<p>Details and images you enter are processed in your browser and saved in its local storage. We do not receive or store them on a server.</p><p>This website does not currently use advertising or analytics cookies. Our hosting provider may keep standard technical logs such as IP address and browser type.</p><p>To erase your saved data, use “सर्व पुसा” or clear your browser’s site data. On a shared device, erase it after downloading.</p><p>Questions: ${MAIL}</p>`),
  info('terms', 'वापराच्या अटी (Terms of Use)', 'वेबसाइट वापरण्याच्या अटी.', '<p>The tool is free for personal and family use. You are responsible for the accuracy of your details and for having the right to use any photo or image you upload.</p><p>Do not use it to create false or misleading profiles, or to use another person’s details without permission. The service is provided as is and may change.</p>'),
  info('disclaimer', 'अस्वीकरण (Disclaimer)', 'वेबसाइटच्या जबाबदारीच्या मर्यादा.', '<p>We only help you format a biodata. We are not a matrimonial or matchmaking service and do not verify any person’s information. Please verify details independently before making decisions.</p>'),
);
PAGES.push(info('blog', 'मराठी बायोडाटा ब्लॉग', 'Marathi biodata maker, लग्न बायोडाटा फॉरमॅट आणि पत्रिका माहितीवरील लेख.', renderPage(BlogPage, { posts: POSTS })), ...POSTS);
const EN = { about: 'About Us', contact: 'Contact Us', 'privacy-policy': 'Privacy Policy', terms: 'Terms of Use', disclaimer: 'Disclaimer', blog: 'Marathi biodata blog', 'marathi-biodata-format-for-boy': 'Biodata format for boys', 'marathi-biodata-format-for-girl': 'Biodata format for girls', 'how-to-make-marathi-biodata': 'How to make a Marathi biodata' };
const BODY = { about: 'This website helps families make a neat Marathi marriage biodata for free, without signing up.', contact: 'Email suggestions or problems to contact@freemarathibiodatamaker.vercel.app. Please do not send your biodata.', disclaimer: 'We only help you format a biodata. We are not a matchmaking service and do not verify anyone’s information.' };
for (const p of PAGES) { p.en ??= EN[p.slug]; if (BODY[p.slug]) p.body = `<div data-en="<p>${BODY[p.slug]}</p>">${p.body}</div>`; }
const shell = (re) => readFileSync('index.html', 'utf8').match(re)[0];
const header = shell(/<header class="site-header">[\s\S]*?<\/header>/);
const footer = shell(/<footer[\s\S]*?<\/footer>/);
for (const p of PAGES) {
  mkdirSync(`public/${p.slug}`, { recursive: true });
  writeFileSync(`public/${p.slug}/index.html`, `<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="index, follow, max-image-preview:large"><meta name="theme-color" content="#8a1259"><meta name="color-scheme" content="light"><title>${p.title}</title><meta name="description" content="${p.desc}"><link rel="canonical" href="${SITE}/${p.slug}/"><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta property="og:locale" content="mr_IN"><meta property="og:type" content="${p.post ? 'article' : 'website'}"><meta property="og:site_name" content="Free Marathi Biodata Maker"><meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:url" content="${SITE}/${p.slug}/"><meta property="og:image" content="${SITE}/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${p.title}"><meta name="twitter:description" content="${p.desc}"><meta name="twitter:image" content="${SITE}/og-image.png"><link rel="stylesheet" href="/page.css">${p.post ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.h1, description: p.desc, datePublished: '2026-12-31', dateModified: '2026-12-31', wordCount: p.wordCount, inLanguage: 'mr', mainEntityOfPage: `${SITE}/${p.slug}/`, author: { '@type': 'Organization', name: 'Free Marathi Biodata Maker' }, publisher: { '@type': 'Organization', name: 'Free Marathi Biodata Maker', logo: { '@type': 'ImageObject', url: `${SITE}/favicon.svg` } } })}</script>` : ''}</head><body>${header.replace(`href="/${p.slug}/"`, `href="/${p.slug}/" aria-current="page"`)}<main><article><h1 data-en="${p.en}">${p.h1}</h1>${p.body}<p><a class="cta" href="/#make">हा बायोडाटा आत्ताच बनवा</a></p><h2>हेही वाचा</h2><ul>${PAGES.slice(0, 3).filter(o => o !== p).map(o => `<li><a href="/${o.slug}/">${o.h1}</a></li>`).join('')}</ul></article></main>${footer}<script src="/site.js"></script></body></html>`);
}
writeFileSync('public/site.js', `(() => {
const get = () => { try { return localStorage.getItem('site-lang'); } catch { return null; } };
const apply = (l) => {
  document.documentElement.lang = l;
  document.querySelectorAll('[data-en]').forEach((e) => { e.dataset.mr ??= e.innerHTML; e.innerHTML = l === 'en' ? e.dataset.en : e.dataset.mr; });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l));
};
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { try { localStorage.setItem('site-lang', b.dataset.lang); } catch {} apply(b.dataset.lang); }));
apply(get() || 'mr');
addEventListener('pageshow', () => apply(get() || 'mr'));
${readFileSync('src/utils/mobileMenu.js', 'utf8').replace('export function initMobileMenu()', 'function initMobileMenu()')}
initMobileMenu();
})();`);
writeFileSync('public/page.css', readFileSync('src/styles/header.css', 'utf8') + 'html:lang(mr) .en-only{display:none}' + 'body{font-family:sans-serif;line-height:1.7;margin:auto;max-width:720px;padding:16px;background:#fff6e6;color:#2d0f28}h1,h2,a{color:#8a1259}th,td{border:1px solid #e8cfa8;padding:6px 12px;text-align:left}.cta{display:inline-block;background:#f4b731;padding:10px 22px;border-radius:30px;font-weight:700}body{max-width:none;padding:0}main{max-width:760px;margin:auto;padding:16px}.site-footer{background:#3d0932;color:#fff4de;padding:14px max(16px,calc((100% - 1150px)/2))}.site-footer a{color:#ffd978;text-decoration:none}.site-footer{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding-block:28px}.site-footer nav{display:grid;gap:6px;align-content:start}.site-footer h2{color:#ffd978;font-size:1.2rem;margin:0 0 6px}.copy{grid-column:1/-1;margin:0}');
appendFileSync('public/page.css', '.blog-intro{max-width:760px;margin:0 auto 20px;color:#725d69}.blog-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.blog-card{overflow:hidden;border:1px solid #e8cfa8;border-radius:18px;background:#fffdf8;box-shadow:0 10px 26px #5c183b12}.blog-card-link{display:block;height:100%;text-decoration:none;color:inherit}.blog-card-visual{height:170px;overflow:hidden;background:#f7dfb5}.blog-card-visual svg{display:block;width:100%;height:100%}.blog-card-content{padding:16px}.blog-category{display:inline-block;margin-bottom:8px;color:#58722b;font-size:.82rem;font-weight:800}.blog-card h2{margin:0 0 8px;font-size:1.2rem;line-height:1.35}.blog-card p{margin:0 0 14px;color:#725d69}.blog-read-more{color:#8a1259;font-weight:800}.blog-card-link:hover h2,.blog-card-link:focus h2{text-decoration:underline}main:has(.blog-grid){max-width:1180px}@media(max-width:860px){.blog-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.blog-grid{grid-template-columns:1fr}.blog-card-visual{height:190px}}');
writeFileSync('public/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#8a1259"/><path d="M11 56V28Q11 19 20 17Q28 15 32 6Q36 15 44 17Q53 19 53 28V56" fill="none" stroke="#f4b731" stroke-width="3" stroke-linecap="round"/><rect x="19" y="24" width="26" height="32" rx="3" fill="#fff8ec"/><path d="M32 40C22 34 25 27 29 28Q31 29 32 31Q33 29 35 28C39 27 42 34 32 40Z" fill="#c2185b"/><path d="M24 45H40M27 50H37" stroke="#8a1259" stroke-width="2.5" stroke-linecap="round"/><g fill="#ff8c1a"><circle cx="11" cy="56" r="4"/><circle cx="53" cy="56" r="4"/><circle cx="32" cy="7" r="3.5"/></g></svg>');
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...PAGES.map(p => p.slug + '/')].map(s => `<url><loc>${SITE}/${s}</loc><lastmod>2026-12-31</lastmod><changefreq>${s === '' ? 'weekly' : 'monthly'}</changefreq><priority>${s === '' ? '1.0' : '0.8'}</priority></url>`).join('')}</urlset>`);
