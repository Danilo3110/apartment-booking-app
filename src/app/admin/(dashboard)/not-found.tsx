import Link from 'next/link';
import { SearchX } from 'lucide-react';
import { cardBase, primaryButton } from '@/components/admin/styles';

// Shown inside the admin for an inquiry or page that doesn't exist, e.g. /admin/inquiries/999.
export default function AdminNotFound() {
  return (
    <div className={`${cardBase} grid justify-items-center gap-3 px-5 py-14 text-center`}>
      <SearchX size={36} aria-hidden="true" className="text-muted" />
      <h1 className="text-2xl">Not found</h1>
      <p className="max-w-sm text-muted">
        This inquiry or page doesn&apos;t exist. It may have been deleted, or the link is wrong.
      </p>
      <Link href="/admin" className={`${primaryButton} mt-2`}>
        All inquiries
      </Link>
    </div>
  );
}
