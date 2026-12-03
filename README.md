# Apartman Breza – holiday apartment website with booking inquiries

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2d3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169e1?logo=postgresql&logoColor=white)
[![CI](https://github.com/Danilo3110/apartment-booking-app/actions/workflows/ci.yml/badge.svg)](https://github.com/Danilo3110/apartment-booking-app/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-live-2ea44f?logo=vercel&logoColor=white)](https://apartman-breza.vercel.app)

A full-stack Next.js app for a small holiday rental on Zlatibor, Serbia. Visitors get a fast, bilingual (Serbian / English) website. Guests send inquiries that are stored in a database, and the owner answers and tracks them in a password-protected admin panel.

It brings my two earlier front-end demos, a [landing page](https://github.com/Danilo3110/apartment-landing-demo) and an [admin dashboard](https://github.com/Danilo3110/rental-admin-dashboard), together into one product with a real backend.

> **Live demo:** [apartman-breza.vercel.app](https://apartman-breza.vercel.app). The inquiry form saves to a real database. The admin panel needs the owner's sign-in, so the last screenshot below shows what it looks like.

![Desktop screenshot](docs/screenshot-desktop.jpg)

<p align="center"><img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot" width="300"></p>

![Admin panel with inquiry stats and the inquiry list](docs/screenshot-admin.jpg)

## Features

- **Inquiry form backed by a database:**
  - submitted with a Server Action and saved to PostgreSQL through Prisma
  - validated with one Zod schema in two places: in the browser for instant feedback, and on the server, where it can't be bypassed
  - a live price estimate that prices each night by its season, so a stay from late June into July is split correctly; the server recalculates it before saving
  - picking an arrival date fills in the earliest possible departure
  - accessible errors (`aria-invalid`, `aria-describedby`), and focus moves to the first field that needs fixing
  - typed values are kept if sending fails, and a hidden honeypot field filters out spam bots
  - at most 5 inquiries per visitor per hour; the IP address is only stored as an HMAC hash, so it can be counted but not read back
- **Admin panel for the owner** at `/admin`:
  - sign-in with email and password through Better Auth; there's no public sign-up, the owner's account is created by a seed script
  - counts per status and the confirmed revenue at the top, inquiries filterable by status
  - a details page with the stay, the price per season, the guest's message and a "Reply by email" link with the subject already filled in
  - status changes (new, answered, confirmed) saved with a Server Action
  - a table on larger screens and one card per inquiry on phones
- **Ready for search engines and sharing:**
  - a canonical URL and `hreflang` links for each language, plus `x-default` for everyone else
  - Open Graph and Twitter tags with a share image generated for each language at build time (`next/og`)
  - `sitemap.xml` with both languages, and `robots.txt` that keeps the admin and the API out of search results
  - schema.org `LodgingBusiness` data (address, prices, check-in times, amenities). Guest ratings are left out on purpose, because Google doesn't accept a business rating itself.
- **404 pages in the site's design:** any unknown address under `/sr` or `/en` returns a 404 status with a page in that language. Addresses without a language, like `/wp-login.php`, get one first and end on the same page. The admin has its own "not found" message.
- **Tested:** 34 Vitest tests for the price calculation, the form validation, the Server Action and its per-visitor limit (with a mocked database) and the proxy redirects, and GitHub Actions runs lint, type check, tests and a production build on every push
- **Two languages, each with its own URL:** `/sr` and `/en`. Opening `/` redirects to the visitor's language based on the `Accept-Language` header, with Serbian for visitors from the region. Both versions are prerendered to static HTML at build time.
- **Type-safe translations:** the English dictionary is typed from the Serbian one, so a missing or misspelled text fails the type check instead of showing up blank in production. Serbian plural forms use `Intl.PluralRules` ("1 recenzija, 3 recenzije, 5 recenzija"), and numbers and dates are formatted per language (4,9 / 4.9).
- **Server-first rendering:** page sections are React Server Components. Only the parts that react to the user are Client Components (the header with its mobile menu, the gallery, the inquiry form), and they receive already translated texts as props.
- **Gallery with a lightbox** built on the native `<dialog>`:
  - Esc closes it and focus returns to the photo that opened it
  - arrow keys, buttons and swipe on touch screens switch photos
  - the next and previous photos are preloaded, so switching is instant
  - the page behind it doesn't scroll
- **Today's date on a static page:** the price card for the current season is highlighted and the footer shows the current year. Both are calculated in cached functions (`'use cache'` with `cacheLife('days')`), so the page is still prerendered and Next.js regenerates it in the background at most once a day.
- **Reviews and location:** review dates per language ("oktobar 2026." / "October 2026"), star ratings with a screen reader label, a Google Maps embed in the visitor's language (Latin script for Serbian) and nearby places with walking or driving times.
- **Optimized media:** photos are served through `next/image` in responsive sizes. Fonts are self-hosted with `next/font`, including the `latin-ext` subset for Serbian letters.
- **Responsive and accessible:**
  - layouts checked on widths from 320 px phones to 1920 px screens
  - skip link and labelled navigation
  - mobile menu with `aria-expanded` that closes on Esc and locks page scroll while open
  - visible focus styles
  - smooth scrolling that respects `prefers-reduced-motion`

## Roadmap

- [x] Project setup: Next.js App Router, TypeScript (strict), Tailwind CSS 4, ESLint, Prettier
- [x] Language routing (`/sr`, `/en`) with typed dictionaries
- [x] Header with mobile menu and language switch, hero section
- [x] About section with amenities, seasonal prices with the current season highlighted
- [x] Photo gallery with a lightbox
- [x] Guest reviews, location with a map, footer
- [x] Inquiry form: Server Action, validation with Zod, stored in PostgreSQL through Prisma
- [x] Admin panel with sign-in (Better Auth): inquiry list, statuses (new / answered / confirmed), basic stats
- [x] SEO: Open Graph image per language, `hreflang` alternates, sitemap, robots.txt, schema.org `LodgingBusiness`
- [x] Tests (Vitest) and CI (GitHub Actions)
- [x] Deployment to Vercel with a hosted PostgreSQL database (Prisma Postgres)

## Tech stack

| Area      | Used                                                                         |
| --------- | ---------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Server Actions, Cache Components, Turbopack)         |
| UI        | React 19, Tailwind CSS 4, lucide-react                                       |
| Data      | PostgreSQL, Prisma 7 with the `pg` driver adapter, Zod 4                     |
| Auth      | Better Auth (email and password, sessions stored in PostgreSQL)              |
| Language  | TypeScript in strict mode                                                    |
| Testing   | Vitest, GitHub Actions                                                       |
| Tooling   | ESLint (Next.js core web vitals rules), Prettier with Tailwind class sorting |
| Hosting   | Vercel (functions in Frankfurt), Prisma Postgres in the same region          |

## How it works

### Routing and languages

```
GET /         proxy.ts reads Accept-Language   ->  307 redirect to /sr or /en
GET /sr       app/[lang]/page.tsx              ->  static HTML, generated at build time
GET /en       app/[lang]/page.tsx              ->  static HTML, generated at build time
```

Every page lives under the dynamic `app/[lang]` segment. The root layout sets `<html lang>` (`sr-Latn-RS` or `en-GB`), and `generateStaticParams` lists both languages, so Next.js builds each page once per language ahead of time. Unknown values of `lang` return a 404.

### Sending an inquiry

```
browser   InquiryForm      validateInquiry()   errors right away, focus on the first one
             |  submit
server    sendInquiry()    validateInquiry()   the same Zod schema, checked again
                           estimateStay()      price recalculated, not taken from the browser
                           visitorHash()       no more than 5 inquiries per visitor per hour
                           db.inquiry.create() saved with status NEW
             |
browser   "Thank you, Petar!" or an error message, with the typed values kept
```

`sendInquiry` in `src/lib/actions.ts` is a Server Action: a function marked `'use server'` that the form calls like a normal function. Next.js turns that call into a POST request, so the project needs no separate API route. The form uses `useActionState` to get back what the action returned and to show a "Sending..." state while it runs.

### Admin access

```
GET /admin/...   proxy.ts           no session cookie         ->  redirect to /admin/login
                 page               requireAdmin() in lib/admin.ts checks the session in the database
POST (action)    updateInquiryStatus also calls requireAdmin(), Server Actions are public POST endpoints
```

The proxy only checks that a session cookie exists, which is fast but can't tell if the session is still valid. The real check is `requireAdmin()`, which every data function in `src/lib/admin.ts` and every admin Server Action calls first. It's wrapped in React's `cache()`, so a page that loads several things still looks the session up once.

With Cache Components on, anything read per request (the session cookie, the database) has to be inside a `<Suspense>` boundary. The admin pages get it from `loading.tsx`, so the header and a loading skeleton are prerendered and the data streams in.

### Translations

Texts live in plain TypeScript objects instead of JSON. Each language can then handle its own grammar with a small function, and the compiler checks that both languages have the same keys:

```ts
// src/i18n/sr.ts
const sr = {
  hero: {
    title: 'Mir planine, udobnost doma.',
    rating: (rating: string, count: number) =>
      `${rating} · ${count} ${pluralSr(count, 'recenzija', 'recenzije', 'recenzija')}`,
  },
};
export type Dictionary = typeof sr;

// src/i18n/en.ts
const en: Dictionary = {
  hero: {
    title: 'Mountain calm, home comfort.',
    rating: (rating, count) => `${rating} · ${count} ${count === 1 ? 'review' : 'reviews'}`,
  },
};
```

Dictionaries are only read in Server Components, so they never end up in the browser bundle. Functions can't be passed as props to a Client Component, so the texts the form needs at runtime use `{placeholders}` and plural forms stored as data (`{ one: 'noć', few: 'noći', other: 'noći' }`) instead.

### Current season on a static page

The project has [Cache Components](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents) enabled. With it on, reading the current time while a page is prerendered is an error unless that code either runs on every request or is cached. The season only changes a few times a year, so today's season is cached for a day:

```ts
// src/utils/date.ts
export async function getCurrentSeasonId() {
  'use cache';
  cacheLife('days');
  return seasonForMonth(new Date().getMonth()).id;
}
```

The footer year works the same way. The build output confirms it: `/sr` and `/en` stay static, with a revalidation time of one day.

## Getting started

Requires Node.js 24 or newer (see `engines` in `package.json`).

```bash
npm install
cp .env.example .env # then fill in BETTER_AUTH_SECRET (npx auth secret) and ADMIN_PASSWORD
npm run db:start     # local Postgres, no install or password needed
npm run db:migrate   # creates the tables
npm run db:seed      # creates the admin account and 10 demo inquiries
npm run dev          # http://127.0.0.1:5184, admin at /admin
```

`db:start` runs Prisma's local Postgres (`prisma dev`) in the background. To use your own PostgreSQL instead, put its connection string in `DATABASE_URL` in `.env`, leave `SHADOW_DATABASE_URL` empty and skip that step.

On Windows you can also double-click `start.cmd`, which installs the dependencies on first run and opens the browser.

| Script               | What it does                                                           |
| -------------------- | ---------------------------------------------------------------------- |
| `npm run dev`        | Development server on http://127.0.0.1:5184                            |
| `npm run build`      | Production build                                                       |
| `npm run start`      | Serves the production build on http://127.0.0.1:5185                   |
| `npm run db:start`   | Starts the local Postgres server in the background                     |
| `npm run db:migrate` | Applies database migrations                                            |
| `npm run db:seed`    | Creates the admin account and demo inquiries                           |
| `npm run db:studio`  | Opens Prisma Studio to browse saved inquiries                          |
| `npm run lint`       | ESLint                                                                 |
| `npm run typecheck`  | TypeScript check without emitting files                                |
| `npm test`           | Runs the Vitest tests once (`npm run test:watch` to keep them running) |
| `npm run format`     | Prettier, including Tailwind class order                               |

## Deployment

The live site runs on Vercel with a Prisma Postgres database. To deploy your own copy:

1. Import the repository on Vercel and add one environment variable, `BETTER_AUTH_SECRET` (a new random value, not the local one).
2. Add a PostgreSQL database to the project. Prisma Postgres from the Vercel Marketplace sets `DATABASE_URL` for you; any other PostgreSQL works if you set `DATABASE_URL` yourself.
3. Set the Functions region (Settings → Functions) to the database's region, so queries don't cross an ocean.
4. Create the tables and the admin account from your machine, against the hosted database:

```bash
export DATABASE_URL="postgres://..."   # the hosted database, not the local one
npx prisma migrate deploy              # applies the existing migrations, nothing else
ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="..." npm run db:seed
```

`SITE_URL` and the Better Auth base URL don't need to be set: both fall back to Vercel's production domain (`VERCEL_PROJECT_PRODUCTION_URL`). After that, every push to `main` deploys automatically. A change that adds a migration needs `prisma migrate deploy` against the hosted database before it's pushed.

## Project structure

```
.github/workflows/     CI: lint, type check, tests and build on every push
prisma/
  schema.prisma        Inquiry model and the Better Auth tables (user, session, account)
  migrations/          SQL migrations, applied with npm run db:migrate
  seed.ts              admin account from .env and demo inquiries
src/
  app/
    [lang]/
      layout.tsx       root layout: <html lang>, fonts, one static build per language
      page.tsx         home page: dictionary, metadata (canonical, hreflang, Open Graph), sections
      opengraph-image.tsx   share image, generated once per language
      not-found.tsx    404 in the visitor's language
      [...rest]/       catches every unknown address under /sr and /en and shows the 404
    admin/
      layout.tsx       second root layout, English only, not indexed by search engines
      login/           sign-in page
      (dashboard)/     header with sign-out, inquiry list, inquiry details, loading and
                       "not found" states
    api/auth/          Better Auth endpoints
    sitemap.ts         /sitemap.xml with both languages
    robots.ts          /robots.txt, keeps /admin and /api out of search results
    globals.css        Tailwind import and theme tokens (colors, fonts, spacing, shadows)
    icon.svg           favicon, with favicon.ico as a fallback for older browsers
  components/          page sections (Hero, About, Gallery, Prices, Reviews, Location,
                       Contact, Footer), client parts (Header, GalleryGrid, Lightbox,
                       InquiryForm), StructuredData (schema.org), NotFoundMessage and shared pieces
                       (SectionHead, ButtonLink, Stars...)
    admin/             sign-in form, status badge, submit button, shared admin styles
  data/apartment.ts    content that doesn't depend on the language: photos, amenities,
                       seasons and prices, reviews, nearby places, contact, map links
  i18n/
    config.ts          supported languages and the hasLocale type guard
    sr.ts, en.ts       texts; en.ts is typed from sr.ts
    dictionaries.ts    getDictionary(lang)
  lib/
    actions.ts         sendInquiry Server Action
    inquiry.ts         Zod schema and validation, shared by the form and the action
    auth.ts            Better Auth config: email and password, sign-up turned off
    admin.ts           requireAdmin() and the data the admin pages read
    admin-actions.ts   sign in, sign out, change an inquiry's status
    db.ts              Prisma client with the pg adapter
    site.ts            the website's public URL (local, SITE_URL or Vercel's domain)
  utils/
    stay.ts            dates, nights, seasons and the price estimate
    date.ts            today's season and the current year (cached)
    format.ts          plural forms, prices, ratings and dates per language
  proxy.ts             adds the language to every address (/ -> /sr), sends /admin to sign-in
                       without a session
  **/*.test.ts         Vitest tests, next to the code they test
docs/                  screenshots for this README
```

## Design

The visual design comes from the earlier landing page and was rewritten from SCSS to Tailwind. Headings use Fraunces and body text uses Manrope. The color palette (paper, ink, muted, primary green and accent brown) and the section spacing are defined once as Tailwind theme tokens in `globals.css`, so components use classes like `bg-paper`, `text-muted` and `py-section` instead of raw values.

## Notes

This is a demo project: the apartment, prices, contact details and reviews are fictional. Photos are from [Unsplash](https://unsplash.com).

## License

No license has been specified. © 2026 Danilo Lukić, all rights reserved.
