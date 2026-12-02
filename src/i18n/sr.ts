import { pluralSr, type PluralForms } from '@/utils/format';

// Serbian (Latin script). en.ts has to match this shape, TypeScript checks it.
const sr = {
  meta: {
    title: 'Apartman Breza – Zlatibor | Smeštaj za 2–4 osobe',
    description:
      'Svetao apartman sa terasom i pogledom na borovu šumu, 5 minuta hoda od centra Zlatibora. Besplatan parking, Wi-Fi i opremljena kuhinja.',
    // For the Open Graph image.
    imageAlt: 'Apartman Breza na Zlatiboru, smeštaj za 2–4 osobe',
    guests: '2–4 gosta',
    priceFrom: (price: string) => `od ${price} po noći`,
  },

  skip: 'Preskoči na sadržaj',

  notFound: {
    title: 'Ova stranica ne postoji',
    text: 'Možda je adresa pogrešno upisana ili je stranica premeštena. Sve o apartmanu je na početnoj strani.',
    home: 'Na početnu stranu',
    inquiry: 'Pošalji upit',
  },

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

  reviews: {
    eyebrow: 'Utisci gostiju',
    title: 'Gosti nam se vraćaju',
    basedOn: (count: number) =>
      `na osnovu ${count} ${pluralSr(count, 'recenzije', 'recenzije', 'recenzija')}`,
    stars: (rating: string) => `Ocena ${rating} od 5`,
    items: {
      r1: {
        text: 'Apartman je još lepši nego na slikama. Čisto, toplo i mirno, a centar je bukvalno na pet minuta. Vraćamo se zimi!',
        from: 'Beograd',
      },
      r2: {
        text: 'Odlična baza za planinarenje. Sjajna kuhinja, udoban krevet i domaćin koji odgovara za par minuta.',
        from: 'Nemačka',
      },
      r3: {
        text: 'Boravili smo sa psom i zaista smo bili dobrodošli. Jutro na terasi sa pogledom na šumu je najlepši deo dana.',
        from: 'Novi Sad',
      },
    },
  },

  location: {
    eyebrow: 'Lokacija',
    title: 'Mirno, a sve je blizu',
    lead: 'Apartman je u tihom delu Zlatibora, daleko od gužve, a opet blizu svega. Tačnu adresu i uputstvo za dolazak šaljemo uz potvrdu rezervacije.',
    mapTitle: 'Mapa: Zlatibor',
    openMaps: 'Otvori u Google mapama',
    walk: (minutes: number) => `${minutes} min hoda`,
    drive: (minutes: number) => `${minutes} min vožnje`,
  },

  nearby: {
    center: 'Centar i jezero',
    gondola: 'Gondola Zlatibor',
    tornik: 'Ski centar Tornik',
    cave: 'Stopića pećina',
    sirogojno: 'Etno selo Sirogojno',
  },

  contact: {
    eyebrow: 'Upit i rezervacija',
    title: 'Pošaljite upit, javljamo se brzo',
    lead: 'Izaberite datume i broj gostiju, a mi vam šaljemo potvrdu dostupnosti i tačnu cenu.',
    phone: 'Telefon',
    email: 'Email',
    response: 'Vreme odgovora',
    responseValue: 'obično za manje od 2 sata',
  },

  // The form is a Client Component and functions can't be passed to it, so numbers and names
  // go into {placeholders} and word forms are plain data (see `plural` in utils/format.ts).
  form: {
    name: 'Ime i prezime',
    email: 'Email',
    phone: 'Telefon (nije obavezno)',
    arrival: 'Dolazak',
    departure: 'Odlazak',
    guests: 'Broj gostiju',
    guest: { one: 'gost', few: 'gosta', other: 'gostiju' } as PluralForms,
    message: 'Poruka (nije obavezno)',
    messagePlaceholder: 'Npr. dolazimo sa psom ili nam treba krevetac za bebu',
    submit: 'Pošalji upit',
    sending: 'Šaljem...',
    hint: 'Upit je besplatan i ni na šta vas ne obavezuje.',
    honeypot: 'Ne popunjavajte ovo polje',
    errors: {
      name: 'Unesite ime i prezime.',
      email: 'Unesite ispravnu email adresu.',
      phone: 'Broj telefona je predugačak.',
      arrival: 'Izaberite datum dolaska (danas ili kasnije).',
      departure: 'Datum odlaska mora biti posle dolaska.',
      minNights: 'Minimalan boravak je {nights}.',
      guests: 'Izaberite broj gostiju.',
      message: 'Poruka je predugačka.',
      failed: 'Slanje nije uspelo. Pokušajte ponovo ili nas pozovite telefonom.',
      limited:
        'Poslali ste više upita za kratko vreme. Pokušajte ponovo za sat vremena ili nas pozovite telefonom.',
    },
    estimate: {
      title: 'Procena cene',
      empty: 'Izaberite datume dolaska i odlaska da vidite procenu cene.',
      night: { one: 'noć', few: 'noći', other: 'noći' } as PluralForms,
      total: 'Ukupno za {nights}',
      note: 'Konačnu cenu potvrđujemo u odgovoru na upit.',
    },
    success: {
      title: 'Hvala, {name}!',
      text: 'Upit je poslat. Odgovor stiže na {email} u najkraćem roku.',
      again: 'Pošalji novi upit',
    },
  },

  footer: {
    tagline: 'Apartman za odmor na Zlatiboru, za 2–4 osobe.',
    address: 'Zlatibor, Srbija',
    rights: (year: number) => `© ${year} Apartman Breza`,
    demo: 'Demo sajt: smeštaj, cene i recenzije su izmišljeni. Fotografije: Unsplash.',
    credit: 'Dizajn i izrada: Danilo Lukić',
  },
};

export type Dictionary = typeof sr;

export default sr;
