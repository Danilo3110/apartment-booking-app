import { LANGUAGES, type Locale } from '@/i18n/config';

const SERBIAN_PLURALS = new Intl.PluralRules('sr-Latn');

/** Picks the Serbian word form for a number: 1 recenzija, 3 recenzije, 5 recenzija. */
export function pluralSr(count: number, one: string, few: string, other: string) {
  const form = SERBIAN_PLURALS.select(count);
  if (form === 'one') return one;
  if (form === 'few') return few;
  return other;
}

export function formatRating(lang: Locale, value: number) {
  return new Intl.NumberFormat(LANGUAGES[lang].intlLocale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}
