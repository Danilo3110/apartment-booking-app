import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';

// Unknown admin addresses, e.g. /admin/settings, show ../not-found.tsx inside the admin.
export default async function UnknownAdminPage() {
  await requireAdmin();
  notFound();
}
