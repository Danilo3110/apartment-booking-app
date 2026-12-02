import { pluralSr } from '@/utils/format';

// Serbian (Latin script). en.ts has to match this shape, TypeScript checks it.
const sr = {
  meta: {
    title: 'Apartman Breza – Zlatibor | Smeštaj za 2–4 osobe',
    description:
      'Svetao apartman sa terasom i pogledom na borovu šumu, 5 minuta hoda od centra Zlatibora. Besplatan parking, Wi-Fi i opremljena kuhinja.',
  },

  skip: 'Preskoči na sadržaj',

  nav: {
    label: 'Glavna navigacija',
    about: 'O apartmanu',
    gallery: 'Galerija',
    prices: 'Cene',
    reviews: 'Utisci',
    location: 'Lokacija',
    cta: 'Pošalji upit',
    menu: 'Otvori meni',
    close: 'Zatvori meni',
    language: 'Izbor jezika',
  },

  hero: {
    eyebrow: 'Zlatibor, Srbija',
    title: 'Mir planine, udobnost doma.',
    text: 'Svetao apartman sa terasom i pogledom na borovu šumu, pet minuta hoda od centra Zlatibora.',
    photoAlt: 'Drvena kuća pored jezera, okružena šumom i planinama',
    cta: 'Proverite dostupnost',
    gallery: 'Pogledajte fotografije',
    rating: (rating: string, count: number) =>
      `${rating} · ${count} ${pluralSr(count, 'recenzija', 'recenzije', 'recenzija')}`,
  },

  facts: {
    size: 'površina',
    guests: 'gosta',
    bedroom: 'spavaća soba',
    center: 'do centra',
  },
};

export type Dictionary = typeof sr;

export default sr;
