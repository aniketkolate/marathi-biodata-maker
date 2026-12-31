import { createElement as h } from 'react';

const visuals = [
  [
    '#f7dfb5',
    h('g', null,
      h('rect', { x: 62, y: 38, width: 76, height: 96, rx: 8, fill: '#fff8ec' }),
      h('path', { d: 'M78 58h44M78 72h44M78 86h30', stroke: '#8a1259', strokeWidth: 5, strokeLinecap: 'round' }),
      h('circle', { cx: 100, cy: 104, r: 10, fill: '#f4b731' }),
      h('path', { d: 'm91 104 6 6 12-14', fill: 'none', stroke: '#8a1259', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' })),
  ],
  [
    '#efd2df',
    h('g', null,
      h('rect', { x: 58, y: 36, width: 84, height: 100, rx: 10, fill: '#fff8ec' }),
      h('path', { d: 'M74 58h52M74 72h52M74 86h52M74 100h52', stroke: '#8a1259', strokeWidth: 4, strokeLinecap: 'round' }),
      h('path', { d: 'M74 114h52', stroke: '#f4b731', strokeWidth: 7, strokeLinecap: 'round' })),
  ],
  [
    '#d9e6ce',
    h('g', null,
      h('circle', { cx: 100, cy: 86, r: 46, fill: '#fff8ec' }),
      h('circle', { cx: 100, cy: 86, r: 34, fill: 'none', stroke: '#8a1259', strokeWidth: 4 }),
      h('path', { d: 'M100 52v68M66 86h68M76 62l48 48M124 62l-48 48', stroke: '#f4b731', strokeWidth: 5, strokeLinecap: 'round' }),
      h('circle', { cx: 100, cy: 86, r: 8, fill: '#c2185b' })),
  ],
];

const categories = ['बायोडाटा मार्गदर्शन', 'फॉरमॅट टिप्स', 'पत्रिका माहिती'];

function BlogVisual({ index }) {
  const [background, illustration] = visuals[index % visuals.length];
  return h('svg', {
    viewBox: '0 0 200 170',
    role: 'img',
    'aria-label': 'लेखासाठी चित्र',
  },
  h('rect', { width: 200, height: 170, rx: 18, fill: background }),
  h('circle', { cx: 30, cy: 28, r: 16, fill: '#f4b731', opacity: 0.7 }),
  h('circle', { cx: 174, cy: 145, r: 24, fill: '#8a1259', opacity: 0.12 }),
  illustration);
}

export default function BlogPage({ posts }) {
  return h('div', null,
    h('div', { className: 'blog-intro' },
      h('p', null, 'मराठी लग्न बायोडाटा तयार करण्यासाठी उपयुक्त मार्गदर्शन, नमुने आणि पत्रिकेतील रकान्यांची सोपी माहिती वाचा.')),
    h('div', { className: 'blog-grid' },
      posts.map((post, index) => h('article', { className: 'blog-card', key: post.slug },
        h('a', { className: 'blog-card-link', href: `/${post.slug}/` },
          h('div', { className: 'blog-card-visual' }, h(BlogVisual, { index })),
          h('div', { className: 'blog-card-content' },
            h('span', { className: 'blog-category' }, categories[index % categories.length]),
            h('h2', null, post.h1),
            h('p', null, post.desc),
            h('span', { className: 'blog-read-more' }, 'लेख वाचा ', h('span', { 'aria-hidden': 'true' }, '→'))))))));
}
