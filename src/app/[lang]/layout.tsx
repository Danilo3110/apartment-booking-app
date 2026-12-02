import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LANGUAGES, LOCALES, hasLocale } from '@/i18n/config';
import { SITE_URL } from '@/lib/site';
import { fontVariables } from '../fonts';
import '../globals.css';

// Relative URLs in metadata (canonical, hreflang, Open Graph) are resolved against this.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={LANGUAGES[lang].intlLocale}
      className={`${fontVariables} scroll-pt-20 scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
