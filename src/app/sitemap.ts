import type { MetadataRoute } from 'next';
import { LOCALES, languageAlternates } from '@/i18n/config';
import { SITE_URL } from '@/lib/site';

// /sitemap.xml: both language versions, each listing the other as an alternate.
export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages: languageAlternates(SITE_URL) },
  }));
}
