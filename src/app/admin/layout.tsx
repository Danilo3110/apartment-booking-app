import type { Metadata } from 'next';
import { fontVariables } from '../fonts';
import '../globals.css';

export const metadata: Metadata = {
  title: { default: 'Admin', template: '%s · Apartman Breza admin' },
  robots: { index: false, follow: false },
};

// The admin has its own root layout: it's in English only and lives outside /sr and /en.
export default function AdminRootLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-svh bg-paper font-sans antialiased">{children}</body>
    </html>
  );
}
