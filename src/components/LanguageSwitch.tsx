import Link from 'next/link';
import { LANGUAGES, LOCALES, type Locale } from '@/i18n/config';

type Props = {
  current: Locale;
  label: string;
  solid: boolean;
  className?: string;
};

export default function LanguageSwitch({ current, label, solid, className = '' }: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex rounded-full border-[1.5px] p-[3px] ${solid ? 'border-line' : 'border-white/55'} ${className}`}
    >
      {LOCALES.map((code) => {
        const active = code === current;
        const activeClass = solid ? 'bg-primary text-white' : 'bg-white text-ink';

        return (
          <Link
            key={code}
            href={`/${code}`}
            hrefLang={LANGUAGES[code].intlLocale}
            aria-label={LANGUAGES[code].name}
            aria-current={active ? 'true' : undefined}
            className={`rounded-full px-2 py-1 text-xs font-extrabold tracking-wider transition-colors sm:px-2.5 ${active ? activeClass : ''}`}
          >
            {LANGUAGES[code].label}
          </Link>
        );
      })}
    </div>
  );
}
