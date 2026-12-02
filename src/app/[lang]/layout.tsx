import { notFound } from 'next/navigation';
import { LANGUAGES, LOCALES, hasLocale } from '@/i18n/config';
import { fontVariables } from '../fonts';
import '../globals.css';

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
