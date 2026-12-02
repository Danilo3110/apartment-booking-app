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
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const { meta } = getDictionary(lang);
  return { title: meta.title, description: meta.description };
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <>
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
