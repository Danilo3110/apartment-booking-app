import Image from 'next/image';
import { BedDouble, Footprints, MapPin, Maximize, Star, Users } from 'lucide-react';
import { HERO_PHOTO, RATING, photoUrl } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import { formatRating } from '@/utils/format';
import ButtonLink from './ButtonLink';

const FACTS = [
  { icon: Maximize, value: '45 m²', label: 'size' },
  { icon: Users, value: '2–4', label: 'guests' },
  { icon: BedDouble, value: '1', label: 'bedroom' },
  { icon: Footprints, value: '5 min', label: 'center' },
] as const;

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export default function Hero({ lang, dict }: Props) {
  const { hero, facts } = dict;

  return (
    <>
      <section
        id="top"
        className="relative isolate flex min-h-[min(100svh,880px)] items-end overflow-hidden pt-30 pb-34 text-white"
      >
        <div className="absolute inset-0 -z-20 bg-primary-dark">
          <Image
            src={photoUrl(HERO_PHOTO)}
            alt={hero.photoAlt}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-fade" />

        <div className="container">
          <p className="inline-flex items-center gap-2 text-[0.8rem] font-extrabold tracking-[0.14em] uppercase">
            <MapPin size={16} aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 mb-5 max-w-[12ch] text-[clamp(2.9rem,7.5vw,5.6rem)] font-medium tracking-[-0.025em]">
            {hero.title}
          </h1>
          <p className="max-w-[34rem] text-[clamp(1.05rem,1.6vw,1.25rem)] text-white/90">
            {hero.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#inquiry">{hero.cta}</ButtonLink>
            <ButtonLink href="#gallery" variant="outlineLight">
              {hero.gallery}
            </ButtonLink>
          </div>
          <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-[0.92rem] font-semibold backdrop-blur-sm">
            <Star size={16} aria-hidden="true" className="fill-gold text-gold" />
            {hero.rating(formatRating(lang, RATING.score), RATING.count)}
          </p>
        </div>
      </section>

      {/* Key facts card that overlaps the bottom edge of the photo. */}
      <div className="relative z-10 container -mt-18">
        <ul className="grid grid-cols-2 rounded-[18px] bg-surface p-2 shadow-soft md:grid-cols-4 md:p-3">
          {FACTS.map(({ icon: Icon, value, label }) => (
            <li
              key={label}
              className="flex items-center gap-3.5 border-line p-4 md:not-first:border-l"
            >
              <span className="grid size-11 flex-none place-items-center rounded-full bg-accent-soft text-accent-dark">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-display text-[1.35rem] leading-tight font-semibold">
                  {value}
                </strong>
                <span className="block text-[0.85rem] leading-snug text-muted">{facts[label]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
