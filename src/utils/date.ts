import { cacheLife } from 'next/cache';
import { seasonForMonth } from './stay';

// Reading the current time while a page is prerendered needs a cache lifetime with Cache
// Components on. A day is fine for both: the page stays static and refreshes once a day.

/** Today's season, for highlighting its price card. */
export async function getCurrentSeasonId() {
  'use cache';
  cacheLife('days');
  return seasonForMonth(new Date().getMonth()).id;
}

/** The current year for the footer. */
export async function getCurrentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}
