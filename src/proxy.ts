import { NextResponse, type NextRequest } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';
import { LOCALES, type Locale } from '@/i18n/config';

// Visitors whose browser uses a regional language get Serbian, everyone else gets English.
const REGIONAL_LANGUAGES = ['sr', 'hr', 'bs', 'sh', 'cnr'];

function detectLocale(request: NextRequest): Locale {
  const acceptLanguage = request.headers.get('accept-language') ?? '';
  const browserLanguage = acceptLanguage.split(',')[0].split('-')[0].trim().toLowerCase();
  return REGIONAL_LANGUAGES.includes(browserLanguage) ? 'sr' : 'en';
}

// A quick check that a session cookie exists. It can't tell if the session is still valid,
// so every admin page also checks the session itself (see requireAdmin in lib/admin.ts).
function protectAdmin(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === '/admin/login';
  if (!isLogin && !getSessionCookie(request)) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
}

// Every page of the website lives under /sr or /en. Anything else is redirected, e.g. / -> /sr.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return protectAdmin(request);

  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const locale = detectLocale(request);
  request.nextUrl.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals, API routes and the files at the root of the site. Everything else,
  // including addresses like /wp-login.php, gets a language and ends on the website's own 404.
  matcher: ['/((?!_next|api|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml).*)'],
};
