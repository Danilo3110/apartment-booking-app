// Apartment content that doesn't depend on the language. Texts are in src/i18n.
import { AirVent, Car, CookingPot, PawPrint, Trees, Tv, WashingMachine, Wifi } from 'lucide-react';

// next/image makes the smaller sizes, Unsplash only has to send one large photo.
export function photoUrl(id: string) {
  return `https://images.unsplash.com/${id}?w=2400&q=80`;
}

export const HERO_PHOTO = 'photo-1470770841072-f978cf4d019e';

// `name` is a key in dictionary.photos. The grid shows the first VISIBLE_PHOTOS,
// the rest are only in the lightbox.
export const PHOTOS = [
  { id: 'photo-1522708323590-d24dbb6b0267', name: 'living' },
  { id: 'photo-1505693416388-ac5ce068fe85', name: 'bedroom' },
  { id: 'photo-1556911220-bff31c812dba', name: 'kitchen' },
  { id: 'photo-1552321554-5fefe8c9ef14', name: 'bathroom' },
  { id: 'photo-1506905925346-21bda4d32df4', name: 'view' },
  { id: 'photo-1441974231531-c6227db76b6e', name: 'forest' },
  { id: 'photo-1502672260266-1c1ef2d93688', name: 'lounge' },
] as const;

export const VISIBLE_PHOTOS = 5;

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
