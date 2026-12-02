import type { Locale } from './config';
import en from './en';
import sr from './sr';

const DICTIONARIES = { sr, en };

export function getDictionary(lang: Locale) {
  return DICTIONARIES[lang];
}
