import { cacheLife } from 'next/cache';

/** The current year for the footer, cached for a day like getCurrentSeasonId. */
export async function getCurrentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}
