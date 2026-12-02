import type { Metadata } from 'next';
import Link from 'next/link';
import { Inbox } from 'lucide-react';
import StatusBadge, { STATUS_LABELS } from '@/components/admin/StatusBadge';
import { card, cardBase } from '@/components/admin/styles';
import type { InquiryStatus } from '@/generated/prisma/enums';
import { STATUSES, getInquiries, getInquiryStats, isStatus } from '@/lib/admin';
import { formatDateTime, formatDay, formatEuro } from '@/utils/format';
import { nightsBetween, toIsoDate } from '@/utils/stay';

export const metadata: Metadata = { title: 'Inquiries' };

type Stats = Awaited<ReturnType<typeof getInquiryStats>>;
type Inquiry = Awaited<ReturnType<typeof getInquiries>>[number];

export default async function InquiriesPage({ searchParams }: PageProps<'/admin'>) {
  const { status } = await searchParams;
  const filter = isStatus(status) ? status : undefined;
  const [stats, inquiries] = await Promise.all([getInquiryStats(), getInquiries(filter)]);

  return (
    <>
      <h1 className="text-3xl sm:text-4xl">Inquiries</h1>
      <StatCards stats={stats} />
      <StatusTabs current={filter} stats={stats} />
      <InquiryTable inquiries={inquiries} />
    </>
  );
}

function StatCards({ stats }: { stats: Stats }) {
  const items = [
    { label: 'New', value: stats.counts.NEW, note: 'waiting for a reply' },
    { label: 'Answered', value: stats.counts.ANSWERED, note: 'waiting for the guest' },
    { label: 'Confirmed', value: stats.counts.CONFIRMED, note: 'booked stays' },
    {
      label: 'Confirmed revenue',
      value: formatEuro('en', stats.confirmedRevenue),
      note: 'from price estimates',
    },
  ];

  return (
    <dl className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map(({ label, value, note }) => (
        <div key={label} className={`${card} grid content-start gap-1`}>
          <dt className="text-[0.85rem] font-bold text-muted">{label}</dt>
          <dd className="font-display text-3xl leading-tight font-semibold">{value}</dd>
          <dd className="text-[0.8rem] text-muted">{note}</dd>
        </div>
      ))}
    </dl>
  );
}

function StatusTabs({ current, stats }: { current?: InquiryStatus; stats: Stats }) {
  const tabs = [
    { href: '/admin', label: 'All', count: stats.total, active: !current },
    ...STATUSES.map((status) => ({
      href: `/admin?status=${status}`,
      label: STATUS_LABELS[status],
      count: stats.counts[status],
      active: current === status,
    })),
  ];

  return (
    <nav aria-label="Filter by status" className="mt-8 flex flex-wrap gap-2">
      {tabs.map(({ href, label, count, active }) => (
        <Link
          key={href}
          href={href}
          aria-current={active ? 'page' : undefined}
          className={`rounded-full border-[1.5px] px-4 py-1.5 text-[0.9rem] font-bold transition ${active ? 'border-primary bg-primary text-white' : 'border-line bg-surface hover:border-primary'}`}
        >
          {label} <span className={active ? 'text-white/70' : 'text-muted'}>{count}</span>
        </Link>
      ))}
    </nav>
  );
}

function InquiryTable({ inquiries }: { inquiries: Inquiry[] }) {
  if (inquiries.length === 0) {
    return (
      <div
        className={`${cardBase} mt-4 grid justify-items-center gap-2 px-5 py-12 text-center text-muted`}
      >
        <Inbox size={32} aria-hidden="true" />
        No inquiries here yet.
      </div>
    );
  }

  return (
    <>
      <InquiryCards inquiries={inquiries} />
      <div className={`${cardBase} mt-4 hidden overflow-x-auto md:block`}>
        <InquiryRows inquiries={inquiries} />
      </div>
    </>
  );
}

function stayLength(inquiry: Inquiry) {
  const nights = nightsBetween(toIsoDate(inquiry.arrival), toIsoDate(inquiry.departure));
  return `${nights} ${nights === 1 ? 'night' : 'nights'}`;
}

// Phones get one card per inquiry instead of a table that would need sideways scrolling.
function InquiryCards({ inquiries }: { inquiries: Inquiry[] }) {
  return (
    <ul className="mt-4 grid gap-3 md:hidden">
      {inquiries.map((inquiry) => (
        <li key={inquiry.id} className={`${cardBase} grid gap-1.5 p-4`}>
          <div className="flex items-start justify-between gap-3">
            <Link href={`/admin/inquiries/${inquiry.id}`} className="font-bold hover:underline">
              {inquiry.name}
            </Link>
            <StatusBadge status={inquiry.status} />
          </div>
          <p className="text-[0.92rem]">
            {formatDay(inquiry.arrival)} – {formatDay(inquiry.departure)} · {stayLength(inquiry)}
          </p>
          <p className="text-[0.85rem] text-muted">
            {inquiry.guests} {inquiry.guests === 1 ? 'guest' : 'guests'} ·{' '}
            <strong className="text-ink">{formatEuro('en', inquiry.estimatedPrice)}</strong> ·
            received {formatDateTime(inquiry.createdAt)}
          </p>
        </li>
      ))}
    </ul>
  );
}

function InquiryRows({ inquiries }: { inquiries: Inquiry[] }) {
  return (
    <table className="w-full min-w-[720px] text-left text-[0.92rem]">
      <thead className="border-b border-line text-[0.8rem] tracking-wide text-muted uppercase">
        <tr>
          <th className="px-5 py-3 font-bold">Guest</th>
          <th className="px-5 py-3 font-bold">Stay</th>
          <th className="px-5 py-3 font-bold">Guests</th>
          <th className="px-5 py-3 font-bold">Estimate</th>
          <th className="px-5 py-3 font-bold">Received</th>
          <th className="px-5 py-3 font-bold">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {inquiries.map((inquiry) => (
          <tr key={inquiry.id} className="transition-colors hover:bg-paper">
            <td className="px-5 py-3.5">
              <Link
                href={`/admin/inquiries/${inquiry.id}`}
                className="font-bold hover:text-primary hover:underline"
              >
                {inquiry.name}
              </Link>
              <div className="text-[0.85rem] text-muted">{inquiry.email}</div>
            </td>
            <td className="px-5 py-3.5 whitespace-nowrap">
              {formatDay(inquiry.arrival)} – {formatDay(inquiry.departure)}
              <div className="text-[0.85rem] text-muted">{stayLength(inquiry)}</div>
            </td>
            <td className="px-5 py-3.5">{inquiry.guests}</td>
            <td className="px-5 py-3.5 font-bold">{formatEuro('en', inquiry.estimatedPrice)}</td>
            <td className="px-5 py-3.5 whitespace-nowrap text-muted">
              {formatDateTime(inquiry.createdAt)}
            </td>
            <td className="px-5 py-3.5">
              <StatusBadge status={inquiry.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
