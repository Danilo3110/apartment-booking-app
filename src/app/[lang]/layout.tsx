import { Fraunces, Manrope } from 'next/font/google';
import { notFound } from 'next/navigation';
import { LANGUAGES, LOCALES, hasLocale } from '@/i18n/config';
import '../globals.css';

// latin-ext has the Serbian letters (č, ć, đ, š, ž).
const fraunces = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--font-fraunces' });
const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={LANGUAGES[lang].intlLocale}
      className={`${fraunces.variable} ${manrope.variable} scroll-pt-20 scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
