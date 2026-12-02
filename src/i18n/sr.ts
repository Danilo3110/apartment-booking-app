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

  about: {
    eyebrow: 'O apartmanu',
    title: 'Sve što vam treba za opušten odmor',
    text1:
      'Apartman Breza je u mirnom delu Zlatibora, okružen borovima, a opet na samo pet minuta hoda od centra, jezera i gondole.',
    text2:
      'Ima spavaću sobu sa bračnim krevetom, dnevnu sobu sa kaučem na razvlačenje, potpuno opremljenu kuhinju i terasu na kojoj jutarnja kafa ima poseban ukus.',
  },

  amenities: {
    wifi: 'Brz Wi-Fi',
    parking: 'Besplatan parking',
    ac: 'Klima uređaj',
    kitchen: 'Opremljena kuhinja',
    tv: 'Smart TV',
    terrace: 'Terasa sa pogledom',
    washer: 'Veš mašina',
    pets: 'Ljubimci dobrodošli',
  },

  gallery: {
    eyebrow: 'Galerija',
    title: 'Pogledajte gde ćete boraviti',
    lead: 'Svetli prostori, prirodni materijali i šuma na samo par koraka.',
    open: (name: string) => `Otvori fotografiju: ${name}`,
    more: (count: number) =>
      `+${count} ${pluralSr(count, 'fotografija', 'fotografije', 'fotografija')}`,
    close: 'Zatvori galeriju',
    prev: 'Prethodna fotografija',
    next: 'Sledeća fotografija',
  },

  photos: {
    living: 'Dnevna soba',
    bedroom: 'Spavaća soba',
    kitchen: 'Kuhinja',
    bathroom: 'Kupatilo',
    view: 'Pogled na planine',
    forest: 'Šuma u blizini',
    lounge: 'Kutak za odmor',
  },

  prices: {
    eyebrow: 'Cene',
    title: 'Jasne cene, bez skrivenih troškova',
    lead: 'Cena je za ceo apartman po noći, za do 4 osobe. Boravišna taksa i završno čišćenje su uključeni.',
    perNight: 'po noći',
    current: 'Trenutna sezona',
    notes: {
      minNights: (nights: number) =>
        `Minimalan boravak: ${nights} ${pluralSr(nights, 'noć', 'noći', 'noći')}`,
      checkin: 'Prijava od 14 h, odjava do 10 h',
      included: 'Posteljina, peškiri i Wi-Fi su uključeni',
      pets: 'Kućni ljubimci su dobrodošli uz najavu',
    },
  },

  seasons: {
    low: { name: 'Proleće i jesen', months: 'april – jun, septembar – novembar' },
    summer: { name: 'Leto', months: 'jul – avgust' },
    winter: { name: 'Zima i praznici', months: 'decembar – mart' },
  },
};

export type Dictionary = typeof sr;

export default sr;
