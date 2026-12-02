import { Quote } from 'lucide-react';
import { RATING, REVIEWS } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import { formatMonthYear, formatRating } from '@/utils/format';
import SectionHead from './SectionHead';
import Stars from './Stars';

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export default function Reviews({ lang, dict }: Props) {
  const { reviews } = dict;
  const score = formatRating(lang, RATING.score);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-paper-alt py-section">
      <div className="container">
        <div className="mb-section-head flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <SectionHead eyebrow={reviews.eyebrow} title={reviews.title} titleId="reviews-title" />
          <div className="flex items-center gap-4">
            <strong className="font-display text-6xl leading-none font-semibold">{score}</strong>
            <span className="grid gap-1 text-[0.92rem] text-muted">
              <Stars rating={RATING.score} label={reviews.stars(score)} size={18} />
              {reviews.basedOn(RATING.count)}
            </span>
          </div>
        </div>

        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {REVIEWS.map(({ id, author, date, rating }) => (
            <li
              key={id}
              className="flex flex-col gap-4 rounded-[18px] border border-line bg-surface p-7"
            >
              <Quote size={28} aria-hidden="true" className="text-accent" />
              <blockquote className="flex-1 text-[1.02rem] leading-[1.7]">
                <p>{reviews.items[id].text}</p>
              </blockquote>
              <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
                <p className="grid leading-snug">
                  <strong>{author}</strong>
                  <span className="text-[0.85rem] text-muted">
                    {reviews.items[id].from} · {formatMonthYear(lang, date)}
                  </span>
                </p>
                <Stars
                  rating={rating}
                  label={reviews.stars(formatRating(lang, rating))}
                  size={14}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
