import type { ComponentProps } from 'react';

const VARIANTS = {
  accent: 'border-transparent bg-accent text-white hover:bg-accent-dark',
  primary: 'border-transparent bg-primary text-white hover:bg-primary-dark',
  outlineLight: 'border-white/70 text-white hover:border-white hover:bg-white/15',
};

const SIZES = {
  md: 'min-h-12 px-6 py-3 text-[0.98rem]',
  sm: 'min-h-10 px-4.5 py-2 text-sm',
};

type Props = ComponentProps<'a'> & {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
};

// An <a> that looks like a button, for in-page anchors (#inquiry). Routes use next/link.
export default function ButtonLink({
  variant = 'accent',
  size = 'md',
  className = '',
  ...props
}: Props) {
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] leading-tight font-bold whitespace-nowrap transition hover:-translate-y-px active:translate-y-0 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    />
  );
}
