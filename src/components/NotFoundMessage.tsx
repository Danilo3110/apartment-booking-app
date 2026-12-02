import type { ReactNode } from 'react';
import Logo from './Logo';

type Props = {
  homeHref: string;
  title: string;
  text: string;
  children: ReactNode;
};

// Shared by the website's 404 and the global one, the links differ.
export default function NotFoundMessage({ homeHref, title, text, children }: Props) {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-5 py-12 text-ink">
      <div className="grid max-w-lg justify-items-center gap-5 text-center">
        <Logo href={homeHref} />
        <p
          aria-hidden="true"
          className="font-display text-[clamp(5rem,18vw,8rem)] leading-none font-semibold text-primary"
        >
          404
        </p>
        <h1 className="text-[clamp(1.8rem,5vw,2.4rem)]">{title}</h1>
        <p className="text-lead text-muted">{text}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </main>
  );
}
