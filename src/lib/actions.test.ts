import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sendInquiry } from './actions';
import { db } from './db';

// The real database isn't needed here: the test checks what the action decides to save.
vi.mock('./db', () => ({ db: { inquiry: { create: vi.fn() } } }));

const create = vi.mocked(db.inquiry.create);
const IDLE = { status: 'idle' } as const;

const VALID = {
  name: 'Petar Petrović',
  email: 'petar@example.com',
  phone: '',
  arrival: '2027-06-29',
  departure: '2027-07-03',
  guests: '3',
  message: '',
  language: 'sr',
};

function formData(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2027-06-01T10:00:00'));
  create.mockReset();
  create.mockResolvedValue({ id: 7 } as Awaited<ReturnType<typeof db.inquiry.create>>);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('sendInquiry', () => {
  it('saves a valid inquiry with the price calculated on the server', async () => {
    // A price sent from the browser is ignored, the server works it out from the dates.
    const result = await sendInquiry(IDLE, formData({ ...VALID, estimatedPrice: '1' }));

    expect(result).toEqual({ status: 'sent', id: 7, name: VALID.name, email: VALID.email });
    expect(create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        estimatedPrice: 210,
        guests: 3,
        phone: null,
        message: null,
        language: 'sr',
        arrival: new Date('2027-06-29'),
        departure: new Date('2027-07-03'),
      }),
    });
  });

  it('returns the errors and saves nothing when the data is wrong', async () => {
    const result = await sendInquiry(IDLE, formData({ ...VALID, email: 'petar@' }));

    expect(result).toEqual({ status: 'invalid', errors: { email: 'email' } });
    expect(create).not.toHaveBeenCalled();
  });

  it('pretends to succeed for spam bots and saves nothing', async () => {
    const result = await sendInquiry(IDLE, formData({ ...VALID, website: 'https://spam.example' }));

    expect(result.status).toBe('sent');
    expect(create).not.toHaveBeenCalled();
  });

  it('falls back to Serbian for an unknown language', async () => {
    await sendInquiry(IDLE, formData({ ...VALID, language: 'de' }));
    expect(create.mock.calls[0][0].data.language).toBe('sr');
  });

  it('reports a failure when the database is down', async () => {
    create.mockRejectedValue(new Error('connection refused'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(await sendInquiry(IDLE, formData(VALID))).toEqual({ status: 'failed' });
  });
});
