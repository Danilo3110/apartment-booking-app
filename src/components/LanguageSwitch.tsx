import Link from 'next/link';
import { LANGUAGES, LOCALES, type Locale } from '@/i18n/config';

type Props = {
  current: Locale;
  label: string;
  solid: boolean;
};

export default function LanguageSwitch({ current, label, solid }: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex rounded-full border-[1.5px] p-[3px] ${solid ? 'border-line' : 'border-white/55'}`}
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
            className={`rounded-full px-2.5 py-1 text-xs font-extrabold tracking-wider transition-colors ${active ? activeClass : ''}`}
          >
            {LANGUAGES[code].label}
          </Link>
        );
      })}
    </div>
  );
}
