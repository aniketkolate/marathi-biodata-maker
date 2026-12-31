import { createElement as h } from 'react';

export default function ContactPage() {
  return h('div', null,
    h('p', null, 'वेबसाइटबद्दल सूचना, तांत्रिक अडचण किंवा नवीन डिझाइनची विनंती असल्यास आम्हाला ईमेल करा.'),
    h('p', null, 'ईमेल: ', h('a', { href: 'mailto:contact@freemarathibiodatamaker.vercel.app' }, 'contact@freemarathibiodatamaker.vercel.app')),
    h('p', null, 'कृपया ईमेलमध्ये तुमचा बायोडाटा, फोटो किंवा इतर वैयक्तिक माहिती पाठवू नका.'));
}
