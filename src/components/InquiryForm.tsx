'use client';

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { CircleCheck, LoaderCircle, Send } from 'lucide-react';
import { MAX_GUESTS, MIN_NIGHTS, type Season } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import { sendInquiry } from '@/lib/actions';
import {
  INQUIRY_FIELDS,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryState,
  type InquiryValues,
} from '@/lib/inquiry';
import { formatEuro, plural } from '@/utils/format';
import { addDays, estimateStay, parseDate, todayIso, type StayEstimate } from '@/utils/stay';

type Texts = Dictionary['form'];
type SeasonNames = Record<Season['id'], string>;

type Props = {
  lang: Locale;
  texts: Texts;
  seasonNames: SeasonNames;
};

const EMPTY_FORM: InquiryValues = {
  name: '',
  email: '',
  phone: '',
  arrival: '',
  departure: '',
  guests: '2',
  message: '',
};

const INITIAL_STATE: InquiryState = { status: 'idle' };

const inputClass =
  'w-full rounded-xl border-[1.5px] border-[#d6cdbd] bg-white px-3.5 py-3 transition hover:border-[#b9ad98] focus:border-primary focus:shadow-[0_0_0_4px_rgb(36_73_58/0.16)] focus:outline-none aria-invalid:border-danger';

const buttonClass =
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-white transition hover:-translate-y-px active:translate-y-0 disabled:cursor-progress disabled:opacity-75';

// The visitor's "today" only exists in the browser. On the server this returns '' and the
// date inputs simply render without a minimum until the page is running in the browser.
const subscribe = () => () => {};
function useToday() {
  return useSyncExternalStore(subscribe, todayIso, () => '');
}

/** Picking an arrival prefills the minimum stay when departure is empty or not after it. */
function applyChange(previous: InquiryValues, name: InquiryField, value: string) {
  const next = { ...previous, [name]: value };
  const departureIsAfter = parseDate(previous.departure) && previous.departure > value;
  if (name === 'arrival' && parseDate(value) && !departureIsAfter) {
    next.departure = addDays(value, MIN_NIGHTS);
  }
  return next;
}

function focusFirstInvalid(form: HTMLFormElement | null, errors: InquiryErrors) {
  const field = INQUIRY_FIELDS.find((name) => errors[name]);
  if (field) (form?.elements.namedItem(field) as HTMLElement | null)?.focus();
}

export default function InquiryForm({ lang, texts, seasonNames }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const today = useToday();
  const [values, setValues] = useState(EMPTY_FORM);
  const [attempted, setAttempted] = useState(false);
  const [closedId, setClosedId] = useState<number | null>(null);
  const [state, formAction, pending] = useActionState(sendInquiry, INITIAL_STATE);

  // The server checks everything again. If it still finds a problem, move focus to that field.
  useEffect(() => {
    if (state.status === 'invalid') focusFirstInvalid(formRef.current, state.errors);
  }, [state]);

  // Errors show up after the first submit, then update live as the guest types.
  const clientErrors = attempted ? (validateInquiry(values, today).errors ?? {}) : {};
  const errors = { ...(state.status === 'invalid' ? state.errors : {}), ...clientErrors };
  const estimate = estimateStay(values.arrival, values.departure);
  const minNightsText = plural(lang, MIN_NIGHTS, texts.estimate.night);

  function errorText(field: InquiryField) {
    const key = errors[field];
    if (!key) return undefined;
    return key === 'minNights'
      ? texts.errors.minNights.replace('{nights}', minNightsText)
      : texts.errors[key];
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setValues((previous) => applyChange(previous, name as InquiryField, value));
  }

  function fieldProps(name: InquiryField) {
    return {
      id: `field-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `error-${name}` : undefined,
      className: `${inputClass} min-h-12.5`,
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);

    const { errors: found } = validateInquiry(values, todayIso());
    if (found) {
      focusFirstInvalid(event.currentTarget, found);
      return;
    }
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  function startOver() {
    if (state.status === 'sent') setClosedId(state.id);
    setValues(EMPTY_FORM);
    setAttempted(false);
  }

  if (state.status === 'sent' && state.id !== closedId) {
    const firstName = state.name.trim().split(/\s+/)[0];
    const [beforeEmail, afterEmail] = texts.success.text.split('{email}');

    return (
      <div
        role="status"
        className="grid justify-items-center gap-4 rounded-[18px] bg-surface px-6 py-12 text-center text-ink shadow-card"
      >
        <CircleCheck size={52} aria-hidden="true" className="text-primary" />
        <h3 className="text-[2rem]">{texts.success.title.replace('{name}', firstName)}</h3>
        <p className="max-w-120 text-muted">
          {beforeEmail}
          <strong className="text-ink">{state.email}</strong>
          {afterEmail}
        </p>
        <button
          type="button"
          onClick={startOver}
          className={`${buttonClass} bg-primary hover:bg-primary-dark`}
        >
          {texts.success.again}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[18px] bg-surface p-[clamp(1.25rem,3.5vw,2.25rem)] text-ink shadow-card"
    >
      <div className="grid gap-4.5 sm:grid-cols-2">
        <Field name="name" label={texts.name} error={errorText('name')} full>
          <input {...fieldProps('name')} type="text" autoComplete="name" maxLength={100} />
        </Field>
        <Field name="email" label={texts.email} error={errorText('email')}>
          <input {...fieldProps('email')} type="email" autoComplete="email" />
        </Field>
        <Field name="phone" label={texts.phone} error={errorText('phone')}>
          <input {...fieldProps('phone')} type="tel" autoComplete="tel" maxLength={30} />
        </Field>
        <Field name="arrival" label={texts.arrival} error={errorText('arrival')}>
          <input {...fieldProps('arrival')} type="date" min={today || undefined} />
        </Field>
        <Field name="departure" label={texts.departure} error={errorText('departure')}>
          <input
            {...fieldProps('departure')}
            type="date"
            min={addDays(values.arrival || today, MIN_NIGHTS) || undefined}
          />
        </Field>
        <Field name="guests" label={texts.guests} error={errorText('guests')} full>
          <select {...fieldProps('guests')}>
            {Array.from({ length: MAX_GUESTS }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>
                {plural(lang, count, texts.guest)}
              </option>
            ))}
          </select>
        </Field>
        <Field name="message" label={texts.message} error={errorText('message')} full>
          <textarea
            {...fieldProps('message')}
            rows={4}
            maxLength={1000}
            placeholder={texts.messagePlaceholder}
            className={`${inputClass} min-h-27.5 resize-y`}
          />
        </Field>

        {/* Hidden from people, but spam bots fill it in. */}
        <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
          <label>
            {texts.honeypot}
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <input type="hidden" name="language" value={lang} />

        <Estimate
          lang={lang}
          texts={texts.estimate}
          seasonNames={seasonNames}
          estimate={estimate}
        />

        {(state.status === 'failed' || state.status === 'limited') && (
          <p
            role="alert"
            className="rounded-xl bg-[#fbe9e4] px-4 py-3 font-semibold text-danger sm:col-span-2"
          >
            {texts.errors[state.status]}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className={`${buttonClass} w-full bg-accent hover:bg-accent-dark sm:col-span-2`}
        >
          {pending ? (
            <>
              <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />
              {texts.sending}
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" />
              {texts.submit}
            </>
          )}
        </button>
        <p className="text-center text-[0.84rem] text-muted sm:col-span-2">{texts.hint}</p>
      </div>
    </form>
  );
}

type FieldProps = {
  name: InquiryField;
  label: string;
  error?: string;
  full?: boolean;
  children: ReactNode;
};

function Field({ name, label, error, full = false, children }: FieldProps) {
  return (
    <div className={full ? 'sm:col-span-2' : undefined}>
      <label htmlFor={`field-${name}`} className="mb-1.5 block text-[0.88rem] font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`error-${name}`} className="mt-1.5 text-[0.84rem] font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

type EstimateProps = {
  lang: Locale;
  texts: Texts['estimate'];
  seasonNames: SeasonNames;
  estimate: StayEstimate | null;
};

function Estimate({ lang, texts, seasonNames, estimate }: EstimateProps) {
  return (
    <div
      aria-live="polite"
      className="rounded-xl bg-accent-soft px-4.5 py-4 text-[0.92rem] sm:col-span-2"
    >
      <p className="mb-2 text-[0.78rem] font-extrabold tracking-widest text-accent-dark uppercase">
        {texts.title}
      </p>
      {estimate ? (
        <>
          <ul>
            {estimate.lines.map(({ season, nights }) => (
              <li key={season.id} className="flex justify-between gap-4 py-0.5 text-muted">
                <span>
                  {seasonNames[season.id]} · {plural(lang, nights, texts.night)} ×{' '}
                  {formatEuro(lang, season.price)}
                </span>
                <span>{formatEuro(lang, nights * season.price)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 flex items-baseline justify-between gap-4 border-t border-dashed border-[#d9c3a6] pt-2.5 font-bold">
            <span>
              {texts.total.replace('{nights}', plural(lang, estimate.nights, texts.night))}
            </span>
            <strong className="font-display text-2xl leading-none">
              {formatEuro(lang, estimate.total)}
            </strong>
          </p>
          <p className="mt-1.5 text-[0.85rem] text-muted">{texts.note}</p>
        </>
      ) : (
        <p className="text-[0.85rem] text-muted">{texts.empty}</p>
      )}
    </div>
  );
}
