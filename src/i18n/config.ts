export const LANGUAGES = {
  sr: { intlLocale: 'sr-Latn-RS', label: 'SR', name: 'Srpski' },
  en: { intlLocale: 'en-GB', label: 'EN', name: 'English' },
};

export type Locale = keyof typeof LANGUAGES;

export const LOCALES = Object.keys(LANGUAGES) as Locale[];

export function hasLocale(value: string): value is Locale {
  return value in LANGUAGES;
}
