import { cache } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { InquiryStatus } from '@/generated/prisma/enums';
import { auth } from './auth';
import { db } from './db';

// Everything the admin pages read goes through this file, and every function checks the
// session first. The proxy only looks for a cookie, the real check happens here.

// cache() makes several calls during one request share a single session lookup.
export const requireAdmin = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect('/admin/login');
  return session.user;
});

export const STATUSES = Object.values(InquiryStatus);

export function isStatus(value: unknown): value is InquiryStatus {
  return STATUSES.includes(value as InquiryStatus);
}

export async function getInquiryStats() {
  await requireAdmin();
  const [byStatus, confirmed] = await Promise.all([
    db.inquiry.groupBy({ by: ['status'], _count: { _all: true } }),
    db.inquiry.aggregate({ where: { status: 'CONFIRMED' }, _sum: { estimatedPrice: true } }),
  ]);

  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0])) as Record<
    InquiryStatus,
    number
  >;
  for (const group of byStatus) counts[group.status] = group._count._all;

  return {
    counts,
    total: STATUSES.reduce((sum, status) => sum + counts[status], 0),
    confirmedRevenue: confirmed._sum.estimatedPrice ?? 0,
  };
}

export async function getInquiries(status?: InquiryStatus) {
  await requireAdmin();
  return db.inquiry.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: 'desc' },
    take: 200,
  });
}

export async function getInquiry(id: number) {
  await requireAdmin();
  return db.inquiry.findUnique({ where: { id } });
}
