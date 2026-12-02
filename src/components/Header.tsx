'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import ButtonLink from './ButtonLink';
import LanguageSwitch from './LanguageSwitch';
import Logo from './Logo';

// Tailwind's lg breakpoint, where the full navigation shows.
const DESKTOP_MIN_WIDTH = 1024;

type Props = {
  lang: Locale;
  nav: Dictionary['nav'];
};

export default function Header({ lang, nav }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Esc or when the viewport gets wide.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth >= DESKTOP_MIN_WIDTH && setMenuOpen(false);
    document.body.classList.add('overflow-hidden');
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 isolate z-50 transition-colors duration-300 ${solid ? 'text-ink' : 'text-white'}`}
    >
      {/* The background is a separate element: backdrop-filter on the header itself would
          trap the fixed mobile menu inside the header's height. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition duration-300 ${solid ? 'bg-paper/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md backdrop-saturate-150' : ''}`}
      />

      <div className="container flex h-18 items-center justify-between gap-3 sm:gap-4">
        <Logo onClick={closeMenu} />

        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1.5 text-[0.95rem] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {nav[item.label]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Below 360px the logo, switch and menu button don't fit, so the switch moves into the menu. */}
          <LanguageSwitch
            current={lang}
            label={nav.language}
            solid={solid}
            className="max-[359px]:hidden"
          />
          <div className="hidden sm:block">
            <ButtonLink href="#inquiry" size="sm">
              {nav.cta}
            </ButtonLink>
          </div>
          <button
            type="button"
            className="-mr-1.5 grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-gray-500/15 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? nav.close : nav.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto border-t border-line bg-paper pt-2 pb-8 text-ink lg:hidden"
      >
        <nav aria-label={nav.label} className="container">
          <ul className="mb-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block py-4 font-display text-2xl"
                >
                  {nav[item.label]}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="#inquiry" onClick={closeMenu} className="w-full">
            {nav.cta}
          </ButtonLink>
          <LanguageSwitch
            current={lang}
            label={nav.language}
            solid
            className="mt-6 min-[360px]:hidden"
          />
        </nav>
      </div>
    </header>
  );
}
