import Link from 'next/link';
import { ExternalLink, LogOut } from 'lucide-react';
import { ghostButton } from '@/components/admin/styles';
import Logo from '@/components/Logo';
import { signOut } from '@/lib/admin-actions';

// No session read here: the header is static, so it shows right away while the page streams in
// behind loading.tsx. Each page checks the session itself.
export default function DashboardLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="container flex h-16 items-center justify-between gap-3">
          <Logo href="/admin" label="Breza admin" />
          <nav aria-label="Admin" className="flex items-center gap-2">
            <Link href="/sr" className={`${ghostButton} max-sm:px-3`}>
              <ExternalLink size={17} aria-hidden="true" />
              <span className="max-sm:sr-only">View website</span>
            </Link>
            <form action={signOut}>
              <button type="submit" className={`${ghostButton} max-sm:px-3`}>
                <LogOut size={17} aria-hidden="true" />
                <span className="max-sm:sr-only">Sign out</span>
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="container py-8 sm:py-10">{children}</main>
    </>
  );
}
