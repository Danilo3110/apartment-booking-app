import { LANGUAGES, type Locale } from '@/i18n/config';

const SERBIAN_PLURALS = new Intl.PluralRules('sr-Latn');

/** Picks the Serbian word form for a number: 1 recenzija, 3 recenzije, 5 recenzija. */
export function pluralSr(count: number, one: string, few: string, other: string) {
  const form = SERBIAN_PLURALS.select(count);
  if (form === 'one') return one;
  if (form === 'few') return few;
  return other;
}

/** Whole-euro price: "45 €" in Serbian, "€45" in English. */
export function formatEuro(lang: Locale, value: number) {
  return new Intl.NumberFormat(LANGUAGES[lang].intlLocale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/** 'YYYY-MM-DD' -> "oktobar 2026." / "October 2026". */
export function formatMonthYear(lang: Locale, isoDate: string) {
  const [year, month] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat(LANGUAGES[lang].intlLocale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1));
}

export function formatRating(lang: Locale, value: number) {
  return new Intl.NumberFormat(LANGUAGES[lang].intlLocale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}
