import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Location from '@/components/Location';
import Prices from '@/components/Prices';
import Reviews from '@/components/Reviews';
import StructuredData from '@/components/StructuredData';
import { LANGUAGES, LOCALES, hasLocale, languageAlternates } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { SITE_NAME } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const { meta } = getDictionary(lang);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      // x-default is for visitors whose language isn't listed: / picks one from the browser.
      languages: { ...languageAlternates(), 'x-default': '/' },
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      locale: LANGUAGES[lang].ogLocale,
      alternateLocale: LOCALES.filter((other) => other !== lang).map(
        (other) => LANGUAGES[other].ogLocale,
      ),
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <>
      <StructuredData lang={lang} dict={dict} />
      <a
        href="#main"
        className="sr-only z-[100] rounded-xl bg-primary px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {dict.skip}
      </a>
      <Header lang={lang} nav={dict.nav} />
      <main id="main" tabIndex={-1}>
        <Hero lang={lang} dict={dict} />
        <About dict={dict} />
        <Gallery dict={dict} />
        <Prices lang={lang} dict={dict} />
        <Reviews lang={lang} dict={dict} />
        <Location lang={lang} dict={dict} />
        <Contact lang={lang} dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
