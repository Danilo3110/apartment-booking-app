import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import StatusBadge, { STATUS_LABELS } from '@/components/admin/StatusBadge';
import { card, primaryButton } from '@/components/admin/styles';
import SubmitButton from '@/components/admin/SubmitButton';
import { getDictionary } from '@/i18n/dictionaries';
import { STATUSES, getInquiry } from '@/lib/admin';
import { updateInquiryStatus } from '@/lib/admin-actions';
import { formatDateTime, formatDay, formatEuro } from '@/utils/format';
import { estimateStay, toIsoDate } from '@/utils/stay';

export const metadata: Metadata = { title: 'Inquiry' };

const LANGUAGE_NAMES: Record<string, string> = { sr: 'Serbian', en: 'English' };

export default async function InquiryPage({ params }: PageProps<'/admin/inquiries/[id]'>) {
  const { id } = await params;
  const inquiry = /^\d+$/.test(id) ? await getInquiry(Number(id)) : null;
  if (!inquiry) notFound();

  const estimate = estimateStay(toIsoDate(inquiry.arrival), toIsoDate(inquiry.departure));
  const seasons = getDictionary('en').seasons;
  const stay = `${formatDay(inquiry.arrival)} – ${formatDay(inquiry.departure)}`;
  const replyLink = `mailto:${inquiry.email}?subject=${encodeURIComponent(`Apartman Breza: ${stay}`)}`;

  return (
    <>
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-[0.92rem] font-bold text-muted hover:text-ink"
      >
        <ArrowLeft size={17} aria-hidden="true" />
        All inquiries
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl">{inquiry.name}</h1>
          <p className="mt-1 text-muted">
            #{inquiry.id} · received {formatDateTime(inquiry.createdAt)}
          </p>
        </div>
        <StatusBadge status={inquiry.status} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <section aria-labelledby="stay-title" className={card}>
          <h2 id="stay-title" className="text-xl">
            Stay
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Detail label="Arrival">{formatDay(inquiry.arrival)}</Detail>
            <Detail label="Departure">{formatDay(inquiry.departure)}</Detail>
            <Detail label="Nights">{estimate?.nights ?? '–'}</Detail>
            <Detail label="Guests">{inquiry.guests}</Detail>
          </dl>

          {estimate && (
            <div className="mt-5 rounded-xl bg-accent-soft px-4.5 py-4 text-[0.92rem]">
              <ul>
                {estimate.lines.map(({ season, nights }) => (
                  <li key={season.id} className="flex justify-between gap-4 py-0.5 text-muted">
                    <span>
                      {seasons[season.id].name} · {nights} × {formatEuro('en', season.price)}
                    </span>
                    <span>{formatEuro('en', nights * season.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 flex items-baseline justify-between gap-4 border-t border-dashed border-[#d9c3a6] pt-2.5 font-bold">
                <span>Estimate sent to the guest</span>
                <strong className="font-display text-2xl leading-none">
                  {formatEuro('en', inquiry.estimatedPrice)}
                </strong>
              </p>
            </div>
          )}

          <h3 className="mt-6 text-lg">Message</h3>
          {inquiry.message ? (
            <blockquote className="mt-2 border-l-4 border-line pl-4 whitespace-pre-line">
              {inquiry.message}
            </blockquote>
          ) : (
            <p className="mt-2 text-muted">No message.</p>
          )}
        </section>

        <div className="grid gap-5">
          <section aria-labelledby="guest-title" className={card}>
            <h2 id="guest-title" className="text-xl">
              Guest
            </h2>
            <ul className="mt-4 grid gap-2.5">
              <li className="flex items-center gap-2.5 break-all">
                <Mail size={18} aria-hidden="true" className="flex-none text-primary" />
                <a href={`mailto:${inquiry.email}`} className="hover:underline">
                  {inquiry.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={18} aria-hidden="true" className="flex-none text-primary" />
                {inquiry.phone ? (
                  <a href={`tel:${inquiry.phone}`} className="hover:underline">
                    {inquiry.phone}
                  </a>
                ) : (
                  <span className="text-muted">No phone number</span>
                )}
              </li>
            </ul>
            <p className="mt-4 text-[0.9rem] text-muted">
              Wrote in {LANGUAGE_NAMES[inquiry.language] ?? inquiry.language}, so reply in the same
              language.
            </p>
            <a href={replyLink} className={`${primaryButton} mt-4 w-full`}>
              <Mail size={18} aria-hidden="true" />
              Reply by email
            </a>
          </section>

          <section aria-labelledby="status-title" className={card}>
            <h2 id="status-title" className="text-xl">
              Status
            </h2>
            <form action={updateInquiryStatus.bind(null, inquiry.id)} className="mt-4 grid gap-4">
              <fieldset className="grid gap-2">
                <legend className="sr-only">Inquiry status</legend>
                {STATUSES.map((status) => (
                  <label
                    key={status}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-line px-4 py-3 font-semibold has-checked:border-primary has-checked:bg-paper"
                  >
                    <input
                      type="radio"
                      name="status"
                      value={status}
                      defaultChecked={inquiry.status === status}
                      className="size-4 accent-primary"
                    />
                    {STATUS_LABELS[status]}
                  </label>
                ))}
              </fieldset>
              <SubmitButton className={`${primaryButton} w-full`}>Save status</SubmitButton>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.8rem] font-bold text-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold">{children}</dd>
    </div>
  );
}
