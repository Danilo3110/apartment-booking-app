import type { Dictionary } from './sr';

const en: Dictionary = {
  meta: {
    title: 'Apartman Breza – Zlatibor | Apartment for 2–4 guests',
    description:
      'Bright apartment with a terrace and a view of the pine forest, a 5-minute walk from the center of Zlatibor, Serbia. Free parking, Wi-Fi and a full kitchen.',
  },

  skip: 'Skip to content',

  nav: {
    label: 'Main navigation',
    about: 'About',
    gallery: 'Gallery',
    prices: 'Prices',
    reviews: 'Reviews',
    location: 'Location',
    cta: 'Send inquiry',
    menu: 'Open menu',
    close: 'Close menu',
    language: 'Choose language',
  },

  hero: {
    eyebrow: 'Zlatibor, Serbia',
    title: 'Mountain calm, home comfort.',
    text: 'A bright apartment with a terrace and a view of the pine forest, a five-minute walk from the center of Zlatibor.',
    photoAlt: 'Wooden house by a lake, surrounded by forest and mountains',
    cta: 'Check availability',
    gallery: 'See the photos',
    rating: (rating, count) => `${rating} · ${count} ${count === 1 ? 'review' : 'reviews'}`,
  },

  facts: {
    size: 'living space',
    guests: 'guests',
    bedroom: 'bedroom',
    center: 'to the center',
  },
};

export default en;
