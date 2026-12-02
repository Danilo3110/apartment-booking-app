import { AMENITIES, CONTACT, HERO_PHOTO, PHOTOS, SEASONS, photoUrl } from '@/data/apartment';
import { LANGUAGES, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { formatEuro } from '@/utils/format';

type Props = {
  lang: Locale;
  dict: Dictionary;
};

// schema.org data that search engines read to understand what the page is about.
// Guest ratings are left out on purpose: Google doesn't accept a business rating itself.
export default function StructuredData({ lang, dict }: Props) {
  const prices = SEASONS.map(({ price }) => price);

  const data = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: SITE_NAME,
    description: dict.meta.description,
    url: `${SITE_URL}/${lang}`,
    inLanguage: LANGUAGES[lang].intlLocale,
    image: [HERO_PHOTO, ...PHOTOS.map(({ id }) => id)].map(photoUrl),
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Zlatibor',
      addressCountry: 'RS',
    },
    priceRange: `${formatEuro(lang, Math.min(...prices))} – ${formatEuro(lang, Math.max(...prices))}`,
    checkinTime: '14:00',
    checkoutTime: '10:00',
    petsAllowed: true,
    amenityFeature: AMENITIES.map(({ id }) => ({
      '@type': 'LocationFeatureSpecification',
      name: dict.amenities[id],
      value: true,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // `<` is escaped so a text in the data can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
