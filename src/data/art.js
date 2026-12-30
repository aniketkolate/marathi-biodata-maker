// Original ornaments drawn as SVG, recoloured per template
const G = '#d99a1e';
const uri = (w, h, body) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}`;
const ring = (n, cx, cy, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i} ${cx} ${cy})">${shape}</g>`).join('');
const flower = (x, y, r, c) => ring(8, x, y, `<ellipse cx="${x}" cy="${y - r}" rx="${r * 0.45}" ry="${r}" fill="${c}"/>`) + `<circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="${G}"/>`;
const leaf = (x, y, a, c = '#3f7d2c') => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q14 16 0 44Q-14 16 0 0Z" fill="${c}"/>`;
export const ART = {
  floral: (c) => ({ corner: uri(170, 170, leaf(62, 50, -70) + leaf(50, 62, -20) + leaf(105, 30, -85) + leaf(30, 105, -5) + flower(45, 45, 20, c) + flower(115, 28, 11, c) + flower(28, 115, 11, c)) }),
  rangoli: (c) => {
    const m = uri(200, 200, ring(16, 100, 100, `<path d="M100 12Q118 40 100 62Q82 40 100 12Z" fill="none" stroke="${c}" stroke-width="3"/><circle cx="100" cy="6" r="4" fill="${G}"/>`) + flower(100, 100, 22, c));
    return { corner: m, mark: m };
  },
  paisley: (c) => ({ corner: uri(130, 130, `<path d="M28 30C90 4 126 62 96 98C74 122 40 104 50 80C58 62 86 70 78 86C98 76 92 40 62 38C46 37 36 40 28 30Z" fill="${c}"/>` + flower(70, 62, 7, c) + `<g fill="${G}"><circle cx="112" cy="30" r="5"/><circle cx="30" cy="112" r="5"/><circle cx="24" cy="80" r="3"/></g>`) }),
  toran: (c) => ({ top: uri(700, 90, `<path d="M0 8H700" stroke="${c}" stroke-width="6"/>` + Array.from({ length: 20 }, (_, i) => leaf(18 + i * 35, 14, 0) + flower(35 + i * 35, 14, 7, i % 2 ? '#e8720c' : '#f2b705')).join('')) }),
  mahal: (c) => ({ top: uri(700, 130, `<path d="M5 128V92Q60 90 80 62Q120 74 160 46Q220 58 260 30Q320 36 350 4Q380 36 440 30Q480 58 540 46Q580 74 620 62Q640 90 695 92V128" fill="none" stroke="${c}" stroke-width="6"/><g fill="${G}"><circle cx="160" cy="34" r="7"/><circle cx="540" cy="34" r="7"/><circle cx="80" cy="50" r="7"/><circle cx="620" cy="50" r="7"/></g>`) }),
};
