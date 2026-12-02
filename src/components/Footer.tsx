import { CONTACT, NAV_ITEMS } from '@/data/apartment';
import type { Dictionary } from '@/i18n/sr';
import { getCurrentYear } from '@/utils/date';
import Logo from './Logo';

export default async function Footer({ dict }: { dict: Dictionary }) {
  const { footer, nav } = dict;
  const year = await getCurrentYear();
  const linkClass = 'transition-colors hover:text-white';

  return (
    <footer className="bg-ink-dark pt-14 pb-8 text-[0.94rem] text-white/72">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="text-white">
              <Logo />
            </div>
            <p className="mt-4 max-w-88">{footer.tagline}</p>
          </div>

          <ul className="grid content-start gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {nav[item.label]}
                </a>
              </li>
            ))}
          </ul>

          <address className="grid content-start gap-2 not-italic">
            <span>{footer.address}</span>
            <a href={CONTACT.phoneHref} className={linkClass}>
              {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className={linkClass}>
              {CONTACT.email}
            </a>
          </address>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/12 pt-6 text-[0.82rem] text-white/55">
          <p>{footer.rights(year)}</p>
          <p>{footer.demo}</p>
          <p>{footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
