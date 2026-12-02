'use server';

import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';
import { hasLocale } from '@/i18n/config';
import { estimateStay, todayIso } from '@/utils/stay';
import { db } from './db';
import { INQUIRY_FIELDS, validateInquiry, type InquiryState, type InquiryValues } from './inquiry';

// At most this many inquiries from one visitor per hour. A guest who sends a few is fine,
// a script that sends hundreds is stopped.
const LIMIT_PER_HOUR = 5;
const HOUR_MS = 60 * 60 * 1000;

function readValues(formData: FormData) {
  const entries = INQUIRY_FIELDS.map((field) => [field, String(formData.get(field) ?? '')]);
  return Object.fromEntries(entries) as InquiryValues;
}

/**
 * The visitor's IP address, hashed with the app's secret. The database only gets the hash, which
 * is enough to count inquiries from the same visitor but can't be turned back into the address.
 */
async function visitorHash() {
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get('x-forwarded-for')?.split(',')[0].trim() || requestHeaders.get('x-real-ip');
  if (!ip) return null;
  return createHmac('sha256', process.env.BETTER_AUTH_SECRET ?? '')
    .update(ip)
    .digest('hex');
}

export async function sendInquiry(
  _previous: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const values = readValues(formData);

  // Hidden field that people never see. Bots fill it in, and get a fake "sent".
  if (formData.get('website')) {
    return { status: 'sent', id: 0, name: values.name, email: values.email };
  }

  const { data, errors } = validateInquiry(values, todayIso());
  if (!data) return { status: 'invalid', errors };

  const language = String(formData.get('language'));
  const estimate = estimateStay(data.arrival, data.departure);

  try {
    const ipHash = await visitorHash();
    if (ipHash) {
      const recent = await db.inquiry.count({
        where: { ipHash, createdAt: { gte: new Date(Date.now() - HOUR_MS) } },
      });
      if (recent >= LIMIT_PER_HOUR) return { status: 'limited' };
    }

    const inquiry = await db.inquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        arrival: new Date(data.arrival),
        departure: new Date(data.departure),
        guests: data.guests,
        message: data.message || null,
        estimatedPrice: estimate?.total ?? 0,
        language: hasLocale(language) ? language : 'sr',
        ipHash,
      },
    });
    return { status: 'sent', id: inquiry.id, name: data.name, email: data.email };
  } catch (error) {
    console.error('Saving the inquiry failed:', error);
    return { status: 'failed' };
  }
}
