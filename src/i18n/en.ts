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

  about: {
    eyebrow: 'About the apartment',
    title: 'Everything you need for a relaxed stay',
    text1:
      'Apartman Breza is in a quiet part of Zlatibor, surrounded by pine trees, yet only a five-minute walk from the center, the lake and the gondola.',
    text2:
      'It has a bedroom with a double bed, a living room with a sofa bed, a fully equipped kitchen and a terrace where morning coffee tastes better.',
  },

  amenities: {
    wifi: 'Fast Wi-Fi',
    parking: 'Free parking',
    ac: 'Air conditioning',
    kitchen: 'Full kitchen',
    tv: 'Smart TV',
    terrace: 'Terrace with a view',
    washer: 'Washing machine',
    pets: 'Pets welcome',
  },

  gallery: {
    eyebrow: 'Gallery',
    title: 'Take a look inside',
    lead: 'Bright rooms, natural materials and the forest just a few steps away.',
    open: (name) => `Open photo: ${name}`,
    more: (count) => `+${count} ${count === 1 ? 'photo' : 'photos'}`,
    close: 'Close gallery',
    prev: 'Previous photo',
    next: 'Next photo',
  },

  photos: {
    living: 'Living room',
    bedroom: 'Bedroom',
    kitchen: 'Kitchen',
    bathroom: 'Bathroom',
    view: 'Mountain view',
    forest: 'Forest nearby',
    lounge: 'Reading corner',
  },

  prices: {
    eyebrow: 'Prices',
    title: 'Clear prices, no hidden costs',
    lead: 'Prices are for the whole apartment per night, for up to 4 guests. Tourist tax and final cleaning are included.',
    perNight: 'per night',
    current: 'Current season',
    notes: {
      minNights: (nights) => `Minimum stay: ${nights} ${nights === 1 ? 'night' : 'nights'}`,
      checkin: 'Check-in from 2 pm, check-out by 10 am',
      included: 'Bed linen, towels and Wi-Fi included',
      pets: 'Pets are welcome, just let us know',
    },
  },

  seasons: {
    low: { name: 'Spring & autumn', months: 'April – June, September – November' },
    summer: { name: 'Summer', months: 'July – August' },
    winter: { name: 'Winter & holidays', months: 'December – March' },
  },

  reviews: {
    eyebrow: 'Guest reviews',
    title: 'Our guests come back',
    basedOn: (count) => `based on ${count} ${count === 1 ? 'review' : 'reviews'}`,
    stars: (rating) => `Rated ${rating} out of 5`,
    items: {
      r1: {
        text: 'The apartment is even nicer than in the photos. Clean, warm and quiet, and the center is really just five minutes away. We are coming back in winter!',
        from: 'Belgrade',
      },
      r2: {
        text: 'A perfect base for hiking. Great kitchen, comfortable bed and a host who replies within minutes.',
        from: 'Germany',
      },
      r3: {
        text: 'We stayed with our dog and felt truly welcome. Morning on the terrace with the forest view is the best part of the day.',
        from: 'Novi Sad',
      },
    },
  },

  location: {
    eyebrow: 'Location',
    title: 'Quiet, yet close to everything',
    lead: 'The apartment is in a calm part of Zlatibor, away from the crowds but close to everything. We send the exact address and directions with your booking confirmation.',
    mapTitle: 'Map: Zlatibor',
    openMaps: 'Open in Google Maps',
    walk: (minutes) => `${minutes} min walk`,
    drive: (minutes) => `${minutes} min drive`,
  },

  nearby: {
    center: 'Center and lake',
    gondola: 'Zlatibor gondola',
    tornik: 'Tornik ski resort',
    cave: 'Stopića cave',
    sirogojno: 'Sirogojno ethno village',
  },

  footer: {
    tagline: 'Holiday apartment in Zlatibor for 2–4 guests.',
    address: 'Zlatibor, Serbia',
    rights: (year) => `© ${year} Apartman Breza`,
    demo: 'Demo website: the apartment, prices and reviews are fictional. Photos: Unsplash.',
    credit: 'Design & development: Danilo Lukić',
  },
};

export default en;
