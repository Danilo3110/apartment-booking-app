'use server';

import { hasLocale } from '@/i18n/config';
import { estimateStay, todayIso } from '@/utils/stay';
import { db } from './db';
import { INQUIRY_FIELDS, validateInquiry, type InquiryState, type InquiryValues } from './inquiry';

function readValues(formData: FormData) {
  const entries = INQUIRY_FIELDS.map((field) => [field, String(formData.get(field) ?? '')]);
  return Object.fromEntries(entries) as InquiryValues;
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
      },
    });
    return { status: 'sent', id: inquiry.id, name: data.name, email: data.email };
  } catch (error) {
    console.error('Saving the inquiry failed:', error);
    return { status: 'failed' };
  }
}
