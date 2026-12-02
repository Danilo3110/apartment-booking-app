import { SEASONS, type Season } from '@/data/apartment';

// Dates are 'YYYY-MM-DD' strings, the same format as <input type="date">. Calculations use UTC
// midnight, so a stay never comes out a night short or long because of daylight saving time.

const DAY_MS = 24 * 60 * 60 * 1000;

/** 'YYYY-MM-DD' -> Date, or null if it isn't a real date (2026-02-31 is rejected). */
export function parseDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  // Month 13 gives an invalid Date, 31 February rolls over into March. Both are rejected.
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().startsWith(value) ? date : null;
}

/** A date stored as UTC midnight (Prisma @db.Date) -> 'YYYY-MM-DD'. */
export function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** Today in the local time zone as 'YYYY-MM-DD'. */
export function todayIso() {
  const now = new Date();
  const pad = (number: number) => String(number).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function addDays(value: string, days: number) {
  const date = parseDate(value);
  if (!date) return '';
  return new Date(date.getTime() + days * DAY_MS).toISOString().slice(0, 10);
}

export function nightsBetween(arrival: string, departure: string) {
  const from = parseDate(arrival);
  const to = parseDate(departure);
  if (!from || !to) return 0;
  return Math.round((to.getTime() - from.getTime()) / DAY_MS);
}

/** Month is zero-based like Date.getMonth(). */
export function seasonForMonth(month: number): Season {
  const season = SEASONS.find(({ months }) => months.includes(month));
  if (!season) throw new Error(`No season covers month ${month}`);
  return season;
}

export type StayEstimate = {
  nights: number;
  lines: { season: Season; nights: number }[];
  total: number;
};

/**
 * Prices a stay night by night: each night costs the rate of the season it falls in,
 * so a stay from late June into July is split between two seasons.
 */
export function estimateStay(arrival: string, departure: string): StayEstimate | null {
  const start = parseDate(arrival);
  const nights = nightsBetween(arrival, departure);
  if (!start || nights <= 0) return null;

  const bySeason = new Map<Season['id'], { season: Season; nights: number }>();
  for (let night = 0; night < nights; night++) {
    const date = new Date(start.getTime() + night * DAY_MS);
    const season = seasonForMonth(date.getUTCMonth());
    const line = bySeason.get(season.id) ?? { season, nights: 0 };
    line.nights += 1;
    bySeason.set(season.id, line);
  }

  const lines = [...bySeason.values()];
  const total = lines.reduce((sum, line) => sum + line.nights * line.season.price, 0);
  return { nights, lines, total };
}
