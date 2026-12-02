import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { headers } from 'next/headers';
import { sendInquiry } from './actions';
import { db } from './db';

// The real database isn't needed here: the test checks what the action decides to save.
vi.mock('./db', () => ({ db: { inquiry: { create: vi.fn(), count: vi.fn() } } }));
vi.mock('next/headers', () => ({ headers: vi.fn() }));

const create = vi.mocked(db.inquiry.create);
const count = vi.mocked(db.inquiry.count);
const IDLE = { status: 'idle' } as const;
const VISITOR_IP = '203.0.113.7';

function requestFrom(ip?: string) {
  const requestHeaders = new Headers(ip ? { 'x-forwarded-for': `${ip}, 10.0.0.1` } : {});
  vi.mocked(headers).mockResolvedValue(requestHeaders as Awaited<ReturnType<typeof headers>>);
}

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
  count.mockReset();
  count.mockResolvedValue(0);
  requestFrom(VISITOR_IP);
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

describe('limit per visitor', () => {
  it('stores a hash of the IP address, never the address itself', async () => {
    await sendInquiry(IDLE, formData(VALID));
    const { ipHash } = create.mock.calls[0][0].data;

    expect(ipHash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(create.mock.calls[0][0])).not.toContain(VISITOR_IP);
  });

  it('stops the sixth inquiry within an hour and saves nothing', async () => {
    count.mockResolvedValue(5);

    expect(await sendInquiry(IDLE, formData(VALID))).toEqual({ status: 'limited' });
    expect(create).not.toHaveBeenCalled();
    expect(count.mock.calls[0][0]?.where?.createdAt).toEqual({
      gte: new Date('2027-06-01T09:00:00'),
    });
  });

  it('lets the inquiry through when the address is unknown', async () => {
    requestFrom(undefined);

    expect((await sendInquiry(IDLE, formData(VALID))).status).toBe('sent');
    expect(count).not.toHaveBeenCalled();
  });
});
