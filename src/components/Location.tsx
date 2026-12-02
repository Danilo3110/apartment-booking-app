import { MapPin } from 'lucide-react';
import { MAP_LINK, NEARBY, mapEmbedUrl } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import ButtonLink from './ButtonLink';
import SectionHead from './SectionHead';

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export default function Location({ lang, dict }: Props) {
  const { location, nearby } = dict;

  return (
    <section id="location" aria-labelledby="location-title" className="py-section">
      <div className="container">
        <SectionHead
          eyebrow={location.eyebrow}
          title={location.title}
          lead={location.lead}
          titleId="location-title"
        />

        <div className="mt-section-head grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-12">
          <div className="aspect-4/3 overflow-hidden rounded-[18px] border border-line bg-paper-alt">
            <iframe
              src={mapEmbedUrl(lang)}
              title={location.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block size-full border-0"
            />
          </div>

          <div>
            <ul className="mb-7">
              {NEARBY.map(({ id, icon: Icon, minutes, mode }) => (
                <li
                  key={id}
                  className="flex items-center gap-4 border-b border-line py-4 first:pt-0"
                >
                  <span className="grid size-10.5 flex-none place-items-center rounded-full bg-accent-soft text-accent-dark">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="leading-snug font-semibold">{nearby[id]}</span>
                  <span className="ml-auto text-[0.9rem] whitespace-nowrap text-muted">
                    {location[mode](minutes)}
                  </span>
                </li>
              ))}
            </ul>
            <ButtonLink href={MAP_LINK} target="_blank" rel="noreferrer" variant="primary">
              <MapPin size={18} aria-hidden="true" />
              {location.openMaps}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
