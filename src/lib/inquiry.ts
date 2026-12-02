import { z } from 'zod';
import { MAX_GUESTS, MIN_NIGHTS } from '@/data/apartment';
import { nightsBetween, parseDate } from '@/utils/stay';

// Used twice: in the browser for instant feedback, and in the Server Action, where it really
// counts, because anything sent from the browser can be changed.

export const INQUIRY_FIELDS = [
  'name',
  'email',
  'phone',
  'arrival',
  'departure',
  'guests',
  'message',
] as const;

export type InquiryField = (typeof INQUIRY_FIELDS)[number];
export type InquiryValues = Record<InquiryField, string>;

// Keys in dictionary.form.errors.
export type InquiryErrorKey = InquiryField | 'minNights';
export type InquiryErrors = Partial<Record<InquiryField, InquiryErrorKey>>;

export type InquiryState =
  | { status: 'idle' }
  | { status: 'invalid'; errors: InquiryErrors }
  | { status: 'failed' }
  | { status: 'limited' }
  | { status: 'sent'; id: number; name: string; email: string };

function inquirySchema(today: string) {
  return z
    .object({
      name: z.string().trim().min(2, 'name').max(100, 'name'),
      email: z.string().trim().pipe(z.email('email')),
      phone: z.string().trim().max(30, 'phone'),
      arrival: z.iso.date('arrival').refine((value) => value >= today, 'arrival'),
      departure: z.iso.date('departure'),
      guests: z.coerce.number().int('guests').min(1, 'guests').max(MAX_GUESTS, 'guests'),
      message: z.string().trim().max(1000, 'message'),
    })
    .superRefine(({ arrival, departure }, context) => {
      if (!parseDate(arrival) || !parseDate(departure)) return;
      const nights = nightsBetween(arrival, departure);
      if (nights < 1) {
        context.addIssue({ code: 'custom', path: ['departure'], message: 'departure' });
      } else if (nights < MIN_NIGHTS) {
        context.addIssue({ code: 'custom', path: ['departure'], message: 'minNights' });
      }
    });
}

export type ValidInquiry = z.infer<ReturnType<typeof inquirySchema>>;

/** `today` is 'YYYY-MM-DD'. Returns the cleaned-up values, or one error key per invalid field. */
export function validateInquiry(values: InquiryValues, today: string) {
  const result = inquirySchema(today).safeParse(values);
  if (result.success) return { data: result.data, errors: null };

  const errors: InquiryErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as InquiryField;
    errors[field] ??= issue.message as InquiryErrorKey;
  }
  return { data: null, errors };
}
