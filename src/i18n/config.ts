// `intlLocale` formats numbers and dates and goes on <html lang>, `hreflang` and `ogLocale`
// tell search engines and social networks which language a page is in.
export const LANGUAGES = {
  sr: {
    intlLocale: 'sr-Latn-RS',
    hreflang: 'sr-Latn',
    ogLocale: 'sr_RS',
    label: 'SR',
    name: 'Srpski',
  },
  en: { intlLocale: 'en-GB', hreflang: 'en', ogLocale: 'en_GB', label: 'EN', name: 'English' },
};

export type Locale = keyof typeof LANGUAGES;

export const LOCALES = Object.keys(LANGUAGES) as Locale[];

export function hasLocale(value: string): value is Locale {
  return value in LANGUAGES;
}

/** { 'sr-Latn': '/sr', en: '/en' }, for hreflang links and the sitemap. */
export function languageAlternates(baseUrl = '') {
  return Object.fromEntries(
    LOCALES.map((locale) => [LANGUAGES[locale].hreflang, `${baseUrl}/${locale}`]),
  );
}
