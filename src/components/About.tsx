import { AMENITIES } from '@/data/apartment';
import type { Dictionary } from '@/i18n/sr';
import SectionHead from './SectionHead';

export default function About({ dict }: { dict: Dictionary }) {
  const { about, amenities } = dict;

  return (
    <section id="about" aria-labelledby="about-title" className="py-section">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <SectionHead eyebrow={about.eyebrow} title={about.title} titleId="about-title" />
          <p className="mt-5 text-lead">{about.text1}</p>
          <p className="mt-4 text-muted">{about.text2}</p>
        </div>

        <ul className="grid grid-cols-2 gap-3">
          {AMENITIES.map(({ id, icon: Icon }) => (
            <li
              key={id}
              className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4.5 py-4 text-[0.95rem] leading-snug font-semibold transition hover:-translate-y-0.5 hover:border-primary"
            >
              <Icon size={22} aria-hidden="true" className="flex-none text-primary" />
              {amenities[id]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
