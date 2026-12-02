import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SEASONS } from '@/data/apartment';
import { LOCALES, hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { formatEuro } from '@/utils/format';

// The picture shown when the page is shared (Facebook, WhatsApp, Viber, LinkedIn...).
// One per language, generated at build time.

export const alt = 'Apartman Breza, Zlatibor';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// next/og needs the font files themselves (woff, not woff2). The latin-ext files have č, ć, đ, š, ž.
async function loadFont(name: 'fraunces' | 'manrope', subset: 'latin' | 'latin-ext') {
  const file = join(
    process.cwd(),
    `node_modules/@fontsource/${name}/files/${name}-${subset}-600-normal.woff`,
  );
  return { name, data: await readFile(file), weight: 600 as const, style: 'normal' as const };
}

const fonts = await Promise.all([
  loadFont('fraunces', 'latin'),
  loadFont('fraunces', 'latin-ext'),
  loadFont('manrope', 'latin'),
  loadFont('manrope', 'latin-ext'),
]);

// Without this the image would be generated on every request instead of once per language.
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : 'sr';
  const { meta, hero } = getDictionary(locale);
  const lowestPrice = Math.min(...SEASONS.map(({ price }) => price));

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: 'linear-gradient(135deg, #24493a 0%, #1a372b 100%)',
        color: '#fffdf9',
        fontFamily: 'manrope',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="16" fill="#f6f2ea" />
          <path d="M32 11 18 33h8l-9 13h30l-9-13h8L32 11Z" fill="#24493a" />
          <rect x="29" y="46" width="6" height="8" rx="2" fill="#c98a45" />
        </svg>
        <span style={{ fontFamily: 'fraunces', fontSize: 40 }}>Apartman Breza</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <span
          style={{ fontSize: 26, letterSpacing: 5, textTransform: 'uppercase', color: '#f0c38e' }}
        >
          {hero.eyebrow}
        </span>
        <span style={{ fontFamily: 'fraunces', fontSize: 88, lineHeight: 1.05, maxWidth: 900 }}>
          {hero.title}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 16, fontSize: 28 }}>
        {[meta.guests, meta.priceFrom(formatEuro(locale, lowestPrice))].map((text) => (
          <span
            key={text}
            style={{
              padding: '12px 26px',
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.12)',
            }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>,
    { ...size, fonts },
  );
}
