import { LANGUAGES, type Locale } from '@/i18n/config';

const SERBIAN_PLURALS = new Intl.PluralRules('sr-Latn');

/** Picks the Serbian word form for a number: 1 recenzija, 3 recenzije, 5 recenzija. */
export function pluralSr(count: number, one: string, few: string, other: string) {
  const form = SERBIAN_PLURALS.select(count);
  if (form === 'one') return one;
  if (form === 'few') return few;
  return other;
}

// Word forms for a number. English only uses `one` and `other`, Serbian also needs `few`.
export type PluralForms = { one: string; few?: string; other: string };

/**
 * "3 noći", "1 night". Same idea as pluralSr, but the forms are plain data, so it also works
 * for texts that a Client Component gets from the dictionary.
 */
export function plural(lang: Locale, count: number, forms: PluralForms) {
  const form = new Intl.PluralRules(LANGUAGES[lang].intlLocale).select(count);
  if (form === 'one') return `${count} ${forms.one}`;
  if (form === 'few' && forms.few) return `${count} ${forms.few}`;
  return `${count} ${forms.other}`;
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
