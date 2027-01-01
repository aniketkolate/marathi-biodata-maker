const vowels = {
  a: ['अ', ''], aa: ['आ', 'ा'], A: ['आ', 'ा'], i: ['इ', 'ि'], ii: ['ई', 'ी'], ee: ['ई', 'ी'], I: ['ई', 'ी'],
  u: ['उ', 'ु'], uu: ['ऊ', 'ू'], oo: ['ऊ', 'ू'], U: ['ऊ', 'ू'], e: ['ए', 'े'], ai: ['ऐ', 'ै'],
  o: ['ओ', 'ो'], au: ['औ', 'ौ'], ri: ['ऋ', 'ृ'],
};

const consonants = {
  kSh: 'क्ष', ksh: 'क्ष', dny: 'ज्ञ', jny: 'ज्ञ', gy: 'ज्ञ', chh: 'छ',
  kh: 'ख', gh: 'घ', ch: 'च', jh: 'झ', th: 'थ', dh: 'ध', ph: 'फ', bh: 'भ',
  sh: 'श', Sh: 'ष', ng: 'ङ', ny: 'ञ', k: 'क', g: 'ग', c: 'च', j: 'ज',
  T: 'ट', Th: 'ठ', D: 'ड', Dh: 'ढ', N: 'ण', t: 'त', d: 'द', n: 'न',
  p: 'प', f: 'फ', b: 'ब', m: 'म', y: 'य', r: 'र', l: 'ल', v: 'व', w: 'व',
  s: 'स', h: 'ह', L: 'ळ', q: 'क़', x: 'क्ष', M: 'ं', H: 'ः', z: 'ज',
};
const tokens = [...Object.keys(vowels), ...Object.keys(consonants)].sort((a, b) => b.length - a.length);
const marathiDigits = '०१२३४५६७८९';

const normalizeRomanInput = (value) => value
  .replace(/(^|[\s([{])([A-Z])(?=[a-z]|$)/g, (_, boundary, letter) => boundary + letter.toLowerCase())
  .replace(/\b[A-Z]{2,}\b/g, word => word.toLowerCase())
  .replace(/\bpune\b/gi, 'puNe')
  .replace(/\bmarathi\b/gi, 'marAThI')
  .replace(/\bnamaskar\b/gi, 'namaskaar')
  .replace(/dnya(?=n)/gi, 'dnyaa')
  .replace(/n(?=j)/g, 'M')
  .replace(/ksh(a?)n/gi, (_, vowel) => `kSh${vowel}N`)
  .replace(/ksh/gi, 'kSh')
  .replace(/a(?=$|[\s.,!?;:])/g, 'aa');

export function transliterateMarathi(value) {
  const raw = normalizeRomanInput(value);
  let output = '';
  let hasPendingConsonant = false;

  for (let index = 0; index < raw.length;) {
    const token = tokens.find(candidate => raw.startsWith(candidate, index));
    if (!token) {
      const character = raw[index];
      output += /[0-9]/.test(character) ? marathiDigits[Number(character)] : character;
      hasPendingConsonant = false;
      index += 1;
      continue;
    }

    if (token === 'M' || token === 'H') {
      output += consonants[token];
      hasPendingConsonant = false;
    } else if (vowels[token]) {
      output += hasPendingConsonant ? vowels[token][1] : vowels[token][0];
      hasPendingConsonant = false;
    } else {
      if (hasPendingConsonant) output += '्';
      output += consonants[token];
      hasPendingConsonant = true;
    }
    index += token.length;
  }

  return output;
}