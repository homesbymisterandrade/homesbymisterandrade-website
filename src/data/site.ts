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
  phone: '(323) 707-5861',
  phoneHref: 'tel:+13237075861',
  whatsapp: '13237075861', // digits only, country code first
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
 * Photos: real Texas homes in /public/images, plus Pexels stock (free for
 * commercial use) for the rest. Replace stock by dropping files in
 * /public/images and changing the src below.
 */
const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const photos = {
  hero: { src: '/images/home-porch.jpg', alt: { en: 'Brick family home with a front porch in Texas', es: 'Casa familiar de ladrillo con porche en Texas' } },
  buy: { src: '/images/home-street.jpg', alt: { en: 'New homes on a sunny street in a Texas neighborhood', es: 'Casas nuevas en una calle soleada de un vecindario de Texas' } },
  sell: { src: px(1396132, 1200), alt: { en: 'Modern home exterior lit at dusk', es: 'Fachada de casa moderna iluminada al anochecer' } },
  protect: { src: px(106399, 1200), alt: { en: 'Two-story home with warm lights in the windows', es: 'Casa de dos pisos con luces encendidas' } },
  relocate: { src: px(3935320, 1200), alt: { en: 'Bright suburban home with a wide lawn', es: 'Casa luminosa con amplio jardín' } },
  cta: { src: px(164522, 2000), alt: { en: 'Two-story home in a quiet neighborhood', es: 'Casa de dos pisos en un vecindario tranquilo' } },
};
