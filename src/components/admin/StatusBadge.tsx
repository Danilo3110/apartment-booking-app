import type { InquiryStatus } from '@/generated/prisma/enums';

export const STATUS_LABELS: Record<InquiryStatus, string> = {
  NEW: 'New',
  ANSWERED: 'Answered',
  CONFIRMED: 'Confirmed',
};

const STATUS_STYLES: Record<InquiryStatus, string> = {
  NEW: 'bg-accent-soft text-accent-dark',
  ANSWERED: 'bg-[#e3ecf3] text-[#2c5b7a]',
  CONFIRMED: 'bg-[#dcebe2] text-primary',
};

export default function StatusBadge({ status }: { status: InquiryStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
