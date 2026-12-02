import { NextResponse, type NextRequest } from 'next/server';
import { LOCALES, type Locale } from '@/i18n/config';

// Visitors whose browser uses a regional language get Serbian, everyone else gets English.
const REGIONAL_LANGUAGES = ['sr', 'hr', 'bs', 'sh', 'cnr'];

function detectLocale(request: NextRequest): Locale {
  const acceptLanguage = request.headers.get('accept-language') ?? '';
  const browserLanguage = acceptLanguage.split(',')[0].split('-')[0].trim().toLowerCase();
  return REGIONAL_LANGUAGES.includes(browserLanguage) ? 'sr' : 'en';
}

// Every page lives under /sr or /en. Anything else is redirected, e.g. / -> /sr.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const locale = detectLocale(request);
  request.nextUrl.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals and files with an extension (icon.svg, robots.txt...).
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
