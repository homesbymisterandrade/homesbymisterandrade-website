/**
 * Single place for business details.
 * Replace every value marked TODO before launch.
 * TREC: the sponsoring broker's name must appear at least half the size
 * of the largest contact information shown (see Brand Book, page 16).
 */
export const site = {
  name: 'Homes by Mr. Andrade',
  agent: 'Joselito Andrade',
  url: 'https://homesbymisterandrade.com',
  email: 'info@homesbymisterandrade.com',
  phone: '(000) 000-0000', // TODO real phone
  phoneHref: 'tel:+10000000000', // TODO real phone, E.164 format
  broker: 'Sponsoring Broker Name', // TODO
  txLicense: '000000', // TODO TREC license number
  caLicense: '00000000', // TODO CA DRE number
  // TODO: upload the broker-completed IABS form to /public/docs/iabs.pdf
  iabsUrl: '/docs/iabs.pdf',
  cpnUrl: 'https://www.trec.texas.gov/forms/consumer-protection-notice',
  social: {
    instagram: '', // e.g. https://instagram.com/yourhandle
    facebook: '',
    youtube: '',
  },
  since: 1990,
} as const;

export const years = new Date().getFullYear() - site.since;

/**
 * Stock photography (Pexels license, free for commercial use).
 * Temporary: replace with your own listing or neighborhood photos by
 * dropping files in /public/images and changing the src below.
 */
const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const photos = {
  hero: { src: px(186077, 2000), alt: { en: 'Suburban family home at sunset', es: 'Casa familiar al atardecer' } },
  buy: { src: px(3935333, 1200), alt: { en: 'Family home with a two-car garage and front lawn', es: 'Casa familiar con cochera doble y jardín' } },
  sell: { src: px(1396132, 1200), alt: { en: 'Modern home exterior lit at dusk', es: 'Fachada de casa moderna iluminada al anochecer' } },
  protect: { src: px(106399, 1200), alt: { en: 'Two-story home with warm lights in the windows', es: 'Casa de dos pisos con luces encendidas' } },
  relocate: { src: px(3935320, 1200), alt: { en: 'Bright suburban home with a wide lawn', es: 'Casa luminosa con amplio jardín' } },
  cta: { src: px(164522, 2000), alt: { en: 'Two-story home in a quiet neighborhood', es: 'Casa de dos pisos en un vecindario tranquilo' } },
};
