import { describe, expect, it } from 'vitest';
import { addDays, estimateStay, nightsBetween, parseDate, seasonForMonth, toIsoDate } from './stay';

describe('parseDate', () => {
  it('reads input[type=date] values as UTC midnight', () => {
    expect(parseDate('2027-06-29')?.toISOString()).toBe('2027-06-29T00:00:00.000Z');
  });

  it('rejects dates that do not exist and other formats', () => {
    expect(parseDate('2027-02-31')).toBeNull();
    expect(parseDate('2027-13-01')).toBeNull();
    expect(parseDate('29.06.2027.')).toBeNull();
    expect(parseDate('')).toBeNull();
  });
});

describe('addDays and nightsBetween', () => {
  it('cross months and years', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(nightsBetween('2026-12-30', '2027-01-02')).toBe(3);
  });

  it('count every night across a daylight saving change', () => {
    // Clocks in Serbia move forward on 28 March 2027.
    expect(nightsBetween('2027-03-27', '2027-03-29')).toBe(2);
  });

  it('return 0 or an empty string for invalid input', () => {
    expect(nightsBetween('', '2027-01-02')).toBe(0);
    expect(addDays('not a date', 2)).toBe('');
  });

  it('round-trip through Prisma @db.Date values', () => {
    expect(toIsoDate(new Date('2027-07-03'))).toBe('2027-07-03');
  });
});

describe('seasonForMonth', () => {
  it('covers every month of the year', () => {
    for (let month = 0; month < 12; month++) {
      expect(() => seasonForMonth(month)).not.toThrow();
    }
    expect(seasonForMonth(0).id).toBe('winter');
    expect(seasonForMonth(6).id).toBe('summer');
    expect(seasonForMonth(9).id).toBe('low');
  });
});

describe('estimateStay', () => {
  it('prices each night by the season it falls in', () => {
    // 29 and 30 June are low season (45 €), 1 and 2 July are summer (60 €).
    const estimate = estimateStay('2027-06-29', '2027-07-03');

    expect(estimate?.nights).toBe(4);
    expect(estimate?.total).toBe(2 * 45 + 2 * 60);
    expect(estimate?.lines.map(({ season, nights }) => [season.id, nights])).toEqual([
      ['low', 2],
      ['summer', 2],
    ]);
  });

  it('returns null when departure is not after arrival', () => {
    expect(estimateStay('2027-07-03', '2027-07-03')).toBeNull();
    expect(estimateStay('2027-07-03', '2027-07-01')).toBeNull();
    expect(estimateStay('', '')).toBeNull();
  });
});
