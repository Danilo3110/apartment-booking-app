import { cacheLife } from 'next/cache';
import { SEASONS, type Season } from '@/data/apartment';

export function seasonOf(date: Date): Season {
  const season = SEASONS.find(({ months }) => months.includes(date.getMonth()));
  if (!season) throw new Error(`No season covers month ${date.getMonth()}`);
  return season;
}

/**
 * Today's season. The result is cached for a day, so the page can still be prerendered
 * as static HTML and Next.js refreshes it in the background at most once a day.
 */
export async function getCurrentSeasonId() {
  'use cache';
  cacheLife('days');
  return seasonOf(new Date()).id;
}
