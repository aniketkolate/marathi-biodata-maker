import suvarna from '../assets/bg/suvarna.svg';
import samai from '../assets/bg/samai.jpg';
import lotus from '../assets/bg/lotus.jpg';
import diva from '../assets/bg/diva-kamal.jpg';
import toran from '../assets/bg/toran.jpg';
import gulabi from '../assets/bg/gulabi.jpg';
import ganesh from '../assets/bg/ganesh.png';
import rose_marble from '../assets/bg/rose-marble.jpg';
import royal_maroon from '../assets/bg/royal-maroon.jpg';
import sonpatti from '../assets/bg/sonpatti.jpg';
import lal_mahal from '../assets/bg/lal-mahal.jpg';
import lal_ganesh from '../assets/bg/lal-ganesh.jpg';
// Picture templates: bg is an A4 image, pad keeps text clear of its artwork
export const DEFAULT_EMBLEM = ganesh;
const p = (id, name, ink, accent, bg, pad, extra) => ({ id, name, paper: '#fffdf7', ink, accent, frame: 'classic', bg, pad, emblem: ganesh, ...extra });
const t = (id, name, paper, ink, accent, frame, art) => ({ id, name, paper, ink, accent, frame, art });
export const TEMPLATES = [
  p('suvarna','सुवर्ण','#1c1a17','#a8821a',suvarna,'62px 85px 62px'),
  p('samai','समई','#2b1a0a','#8a5a0c',samai,'68px 90px 110px'),
  p('diva','दीपकमळ','#2e1c05','#9a5b00',diva,'135px 100px 70px'),
  p('kamalpushpa','कमलपुष्प','#331322','#a81760',lotus,'60px 90px 75px'),
  p('vakratunda','वक्रतुंड','#361417','#b3232f',toran,'300px 85px 120px',{ printed: true }),
  p('lal-ganesh','लाल गणेश','#fff1da','#f7c987',lal_ganesh,'150px 130px 120px', { emblem: '' }),
  p('gulabpakli','गुलाब पाकळी','#3d1a24','#b0405f',gulabi,'95px 85px 105px'),
  p('rose-marble','गुलाबी संगमरवर','#3d1a24','#a83c58',rose_marble,'110px 95px 120px'),
  p('royal-maroon','शाही मरून','#fff3dc','#f0c05a',royal_maroon,'80px 90px 80px'),
  p('sonpatti','सोनपट्टी','#5c1414','#8f3a0e',sonpatti,'80px 90px 80px'),
  p('lal-mahal','लाल महाल','#fff1da','#f2b84b',lal_mahal,'80px 85px 95px'),
  t('shahi','शाही','#fbefd2','#3b1f0b','#8f1414','double corners'),
  t('rangoli','रांगोळी','#fff8e8','#3a1d08','#a63d0a','double art','rangoli'),
  t('padma','पद्म','#fff5f8','#431327','#b0245f','thin art bot','lotus'),
  t('gulab','गुलाब','#fff1f1','#3b0d14','#a3122a','round art','floral'),
  t('nisha','निशिगंध','#101a2e','#f4ecd8','#e8bd5a','art bot','lotus'),
  t('raat','राजेशाही','#2a0f2e','#fdf0d5','#f0c05a','zari corners'),
  t('haldi','हळदी-कुंकू','#fff3b8','#43230a','#b3261e','dashed toran'),
  t('phulora','फुलोरा','#fffaf5','#3d1526','#c2185b','thin art','floral'),
  t('sadha','साधा','#ffffff','#111111','#374151','none'),
];

export const resolveEmblem = (data, template) => {
  if (data.emblem !== null) return data.emblem;
  return template.printed ? '' : template.emblem || '';
};
