// Apartment content that doesn't depend on the language. Texts are in src/i18n.

// next/image makes the smaller sizes, Unsplash only has to send one large photo.
export function photoUrl(id: string) {
  return `https://images.unsplash.com/${id}?w=2400&q=80`;
}

export const HERO_PHOTO = 'photo-1470770841072-f978cf4d019e';

// `label` is a key in dictionary.nav.
export const NAV_ITEMS = [
  { href: '#about', label: 'about' },
  { href: '#gallery', label: 'gallery' },
  { href: '#prices', label: 'prices' },
  { href: '#reviews', label: 'reviews' },
  { href: '#location', label: 'location' },
] as const;

export const RATING = { score: 4.9, count: 38 };
