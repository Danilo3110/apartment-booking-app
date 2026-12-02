import { Trees } from 'lucide-react';

type Props = {
  href?: string;
  label?: string;
  onClick?: () => void;
};

export default function Logo({ href = '#top', label = 'Apartman Breza', onClick }: Props) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight whitespace-nowrap sm:gap-2.5 sm:text-xl"
    >
      <span
        className="grid size-9 place-items-center rounded-[11px] bg-primary text-paper"
        aria-hidden="true"
      >
        <Trees size={20} />
      </span>
      {label}
    </a>
  );
}
