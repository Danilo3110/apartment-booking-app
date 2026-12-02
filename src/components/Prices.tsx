import { Check } from 'lucide-react';
import { MIN_NIGHTS, SEASONS } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import { formatEuro } from '@/utils/format';
import { getCurrentSeasonId } from '@/utils/stay';
import SectionHead from './SectionHead';

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export default async function Prices({ lang, dict }: Props) {
  const { prices, seasons } = dict;
  const currentSeasonId = await getCurrentSeasonId();

  const notes = [
    prices.notes.minNights(MIN_NIGHTS),
    prices.notes.checkin,
    prices.notes.included,
    prices.notes.pets,
  ];

  return (
    <section id="prices" aria-labelledby="prices-title" className="py-section">
      <div className="container">
        <SectionHead
          eyebrow={prices.eyebrow}
          title={prices.title}
          lead={prices.lead}
          titleId="prices-title"
        />

        <ul className="mt-section-head grid gap-x-4 gap-y-6 md:grid-cols-3 md:gap-5">
          {SEASONS.map(({ id, price }) => {
            const isCurrent = id === currentSeasonId;
            const mutedText = isCurrent ? 'text-white/75' : 'text-muted';

            return (
              <li
                key={id}
                className={`relative flex flex-col rounded-[18px] border p-7 ${isCurrent ? 'border-primary bg-primary text-white shadow-soft' : 'border-line bg-surface'}`}
              >
                {isCurrent && (
                  <span className="absolute top-0 left-7 -translate-y-1/2 rounded-full bg-accent px-2.5 py-1 text-[0.72rem] font-extrabold tracking-[0.08em] text-white uppercase">
                    {prices.current}
                  </span>
                )}
                <h3 className="text-[1.45rem]">{seasons[id].name}</h3>
                <p className={`mt-1.5 text-[0.92rem] ${mutedText}`}>{seasons[id].months}</p>
                <p className="mt-auto pt-7 font-display text-[2.8rem] leading-none font-semibold">
                  {formatEuro(lang, price)}
                  <span className={`ml-2 font-sans text-[0.9rem] font-medium ${mutedText}`}>
                    {prices.perNight}
                  </span>
                </p>
              </li>
            );
          })}
        </ul>

        <ul className="mt-10 grid gap-x-10 gap-y-3.5 md:grid-cols-[repeat(2,max-content)]">
          {notes.map((note) => (
            <li key={note} className="flex items-center gap-2.5">
              <Check size={18} aria-hidden="true" className="flex-none text-primary" />
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
