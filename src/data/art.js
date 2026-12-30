// Original ornaments drawn as SVG, recoloured per template
const G = '#d99a1e';
const uri = (w, h, body) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}`;
const ring = (n, cx, cy, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i} ${cx} ${cy})">${shape}</g>`).join('');
const flower = (x, y, r, c) => ring(8, x, y, `<ellipse cx="${x}" cy="${y - r}" rx="${r * 0.45}" ry="${r}" fill="${c}"/>`) + `<circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="${G}"/>`;
const leaf = (x, y, a, c = '#3f7d2c') => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q14 16 0 44Q-14 16 0 0Z" fill="${c}"/>`;
const strip = (body) => uri(700, 110, body);
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const feather = `<path d="M40 190Q60 120 95 75" fill="none" stroke="#2f7d4f" stroke-width="4"/><g transform="rotate(38 112 55)"><ellipse cx="112" cy="55" rx="34" ry="52" fill="#1f8a6d"/><ellipse cx="112" cy="50" rx="23" ry="34" fill="${G}"/><ellipse cx="112" cy="52" rx="15" ry="23" fill="#0e7490"/><ellipse cx="112" cy="58" rx="8" ry="12" fill="#1e1b6b"/></g>`;
const lotus = (x, y, c) => [-70, -35, 70, 35, 0].map(a => `<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y}Q${x - 24} ${y - 34} ${x} ${y - 72}Q${x + 24} ${y - 34} ${x} ${y}Z" fill="${c}" stroke="${G}" stroke-width="3"/>`).join('');
const warli = (x, c) => `<g transform="translate(${x} 20)" stroke="${c}" stroke-width="3" fill="${c}"><circle cx="20" cy="8" r="7"/><path d="M8 20H32L20 38ZM20 38L32 58H8Z"/><path d="M8 22L-6 34M32 22L46 14M12 58L6 76M28 58L34 76" fill="none"/></g>`;
export const ART = {
  feather: () => ({ corner: uri(200, 200, feather) }),
  lotus: (c) => ({ bottom: strip(lotus(350, 100, c) + lotus(150, 105, c) + lotus(550, 105, c) + `<path d="M10 104H690" stroke="${G}" stroke-width="5"/>`) }),
  warli: (c) => ({ top: strip(`<path d="M0 6H700M0 104H700" stroke="${c}" stroke-width="4"/>` + many(12, i => warli(10 + i * 58, c))), bottom: strip(`<path d="M0 8H700" stroke="${c}" stroke-width="4"/>` + many(28, i => `<path d="M${i * 25} 40l12-24 13 24Z" fill="${c}"/>`)) }),
  zendu: (c) => ({ sides: uri(40, 1000, `<path d="M20 0V1000" stroke="#3f7d2c" stroke-width="3"/>` + many(27, i => flower(20, 18 + i * 37, 11, i % 2 ? '#e8720c' : '#f2b705'))) }),
  jaali: (c) => ({ sides: uri(40, 1000, many(25, i => `<path d="M20 ${i * 40}L38 ${i * 40 + 20}L20 ${i * 40 + 40}L2 ${i * 40 + 20}Z" fill="none" stroke="${c}" stroke-width="3"/><circle cx="20" cy="${i * 40 + 20}" r="5" fill="${G}"/>`)) }),
  bandhani: (c) => ({ top: strip(many(5, r => many(34, i => `<circle cx="${12 + i * 20 + (r % 2) * 10}" cy="${10 + r * 18}" r="${5 - r * 0.8}" fill="${r % 2 ? G : c}"/>`))) }),
  floral: (c) => ({ corner: uri(170, 170, leaf(62, 50, -70) + leaf(50, 62, -20) + leaf(105, 30, -85) + leaf(30, 105, -5) + flower(45, 45, 20, c) + flower(115, 28, 11, c) + flower(28, 115, 11, c)) }),
  rangoli: (c) => {
    const m = uri(200, 200, ring(16, 100, 100, `<path d="M100 12Q118 40 100 62Q82 40 100 12Z" fill="none" stroke="${c}" stroke-width="3"/><circle cx="100" cy="6" r="4" fill="${G}"/>`) + flower(100, 100, 22, c));
    return { corner: m, mark: m };
  },
  paisley: (c) => ({ corner: uri(130, 130, `<path d="M28 30C90 4 126 62 96 98C74 122 40 104 50 80C58 62 86 70 78 86C98 76 92 40 62 38C46 37 36 40 28 30Z" fill="${c}"/>` + flower(70, 62, 7, c) + `<g fill="${G}"><circle cx="112" cy="30" r="5"/><circle cx="30" cy="112" r="5"/><circle cx="24" cy="80" r="3"/></g>`) }),
  toran: (c) => ({ top: uri(700, 90, `<path d="M0 8H700" stroke="${c}" stroke-width="6"/>` + Array.from({ length: 20 }, (_, i) => leaf(18 + i * 35, 14, 0) + flower(35 + i * 35, 14, 7, i % 2 ? '#e8720c' : '#f2b705')).join('')) }),
  mahal: (c) => ({ top: uri(700, 130, `<path d="M5 128V92Q60 90 80 62Q120 74 160 46Q220 58 260 30Q320 36 350 4Q380 36 440 30Q480 58 540 46Q580 74 620 62Q640 90 695 92V128" fill="none" stroke="${c}" stroke-width="6"/><g fill="${G}"><circle cx="160" cy="34" r="7"/><circle cx="540" cy="34" r="7"/><circle cx="80" cy="50" r="7"/><circle cx="620" cy="50" r="7"/></g>`) }),
};
