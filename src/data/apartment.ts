// Apartment content that doesn't depend on the language. Texts are in src/i18n.
import { AirVent, Car, CookingPot, PawPrint, Trees, Tv, WashingMachine, Wifi } from 'lucide-react';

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

// `id` is a key in dictionary.amenities.
export const AMENITIES = [
  { id: 'wifi', icon: Wifi },
  { id: 'parking', icon: Car },
  { id: 'ac', icon: AirVent },
  { id: 'kitchen', icon: CookingPot },
  { id: 'tv', icon: Tv },
  { id: 'terrace', icon: Trees },
  { id: 'washer', icon: WashingMachine },
  { id: 'pets', icon: PawPrint },
] as const;

export type Season = {
  id: 'low' | 'summer' | 'winter';
  // Zero-based like Date.getMonth(): 0 = January.
  months: number[];
  // EUR per night for the whole apartment.
  price: number;
};

export const SEASONS: Season[] = [
  { id: 'low', months: [3, 4, 5, 8, 9, 10], price: 45 },
  { id: 'summer', months: [6, 7], price: 60 },
  { id: 'winter', months: [11, 0, 1, 2], price: 70 },
];

export const MIN_NIGHTS = 2;

export const RATING = { score: 4.9, count: 38 };
