import { describe, expect, it } from 'vitest';
import { formatEuro, formatMonthYear, formatRating, plural, pluralSr } from './format';

describe('pluralSr', () => {
  const reviews = (count: number) => pluralSr(count, 'recenzija', 'recenzije', 'recenzija');

  it('follows Serbian grammar, including 11–14 and 21', () => {
    expect([1, 2, 4, 5, 11, 12, 21, 22, 25, 101].map(reviews)).toEqual([
      'recenzija',
      'recenzije',
      'recenzije',
      'recenzija',
      'recenzija',
      'recenzija',
      'recenzija',
      'recenzije',
      'recenzija',
      'recenzija',
    ]);
  });
});

describe('plural', () => {
  it('uses the few form in Serbian and falls back to other in English', () => {
    const night = { one: 'noć', few: 'noći', other: 'noći' };
    const guest = { one: 'guest', other: 'guests' };

    expect(plural('sr', 1, night)).toBe('1 noć');
    expect(plural('sr', 3, night)).toBe('3 noći');
    expect(plural('en', 1, guest)).toBe('1 guest');
    expect(plural('en', 3, guest)).toBe('3 guests');
  });
});

describe('number and date formatting', () => {
  it('writes prices and ratings the way each language does', () => {
    // Intl puts a non-breaking space between the number and the euro sign.
    expect(formatEuro('sr', 45)).toBe('45 €');
    expect(formatEuro('en', 1190)).toBe('€1,190');
    expect(formatRating('sr', 4.9)).toBe('4,9');
    expect(formatRating('en', 5)).toBe('5.0');
  });

  it('shows the month and year of a review', () => {
    expect(formatMonthYear('sr', '2026-10-12')).toBe('oktobar 2026.');
    expect(formatMonthYear('en', '2026-10-12')).toBe('October 2026');
  });
});
