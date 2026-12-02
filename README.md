# Apartman Breza – holiday apartment website with booking inquiries

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)

A full-stack Next.js app for a small holiday rental on Zlatibor, Serbia. Visitors get a fast, bilingual (Serbian / English) website. Guests send inquiries that are stored in a database, and the owner answers and tracks them in a password-protected admin panel.

It brings my two earlier front-end demos, a [landing page](https://github.com/Danilo3110/apartment-landing-demo) and an [admin dashboard](https://github.com/Danilo3110/rental-admin-dashboard), together into one product with a real backend.

> **Status:** in active development. The public page is being built section by section. The database, inquiry form and admin panel come next (see the [roadmap](#roadmap)).

![Desktop screenshot](docs/screenshot-desktop.jpg)

<p align="center"><img src="docs/screenshot-mobile.jpg" alt="Mobile screenshot" width="300"></p>

## Features

- **Two languages, each with its own URL:** `/sr` and `/en`. Opening `/` redirects to the visitor's language based on the `Accept-Language` header, with Serbian for visitors from the region. Both versions are prerendered to static HTML at build time.
- **Type-safe translations:** the English dictionary is typed from the Serbian one, so a missing or misspelled text fails the type check instead of showing up blank in production. Serbian plural forms use `Intl.PluralRules` ("1 recenzija, 3 recenzije, 5 recenzija"), and numbers are formatted per language (4,9 / 4.9).
- **Server-first rendering:** page sections are React Server Components. Only the parts that react to the user are Client Components (the header with its mobile menu, the gallery grid and lightbox), and they receive already translated strings as props.
- **Gallery with a lightbox** built on the native `<dialog>`:
  - Esc closes it and focus returns to the photo that opened it
  - arrow keys, buttons and swipe on touch screens switch photos
  - the next and previous photos are preloaded, so switching is instant
  - the page behind it doesn't scroll
- **Today's date on a static page:** the price card for the current season is highlighted and the footer shows the current year. Both are calculated in cached functions (`'use cache'` with `cacheLife('days')`), so the page is still prerendered and Next.js regenerates it in the background at most once a day.
- **Reviews and location:**
  - review dates formatted per language ("oktobar 2026." / "October 2026")
  - star ratings with a screen reader label ("Rated 4.9 out of 5")
  - a Google Maps embed in the visitor's language, in Latin script for Serbian
  - nearby places with walking or driving times
- **Optimized media:** the hero photo is served through `next/image` in responsive sizes and loaded eagerly as the largest element on the page. Fonts are self-hosted with `next/font`, including the `latin-ext` subset for Serbian letters.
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
- [ ] Inquiry form: Server Action, validation with Zod, stored in PostgreSQL through Prisma
- [ ] Admin panel with sign-in (Auth.js): inquiry list, statuses (new / answered / confirmed), basic stats
- [ ] SEO: Open Graph, `hreflang` alternates, sitemap, schema.org `LodgingBusiness`
- [ ] Tests (Vitest) and deployment to Vercel

## Tech stack

| Area      | Used                                                                         |
| --------- | ---------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Cache Components, Turbopack)                         |
| UI        | React 19, Tailwind CSS 4, lucide-react                                       |
| Language  | TypeScript in strict mode                                                    |
| Tooling   | ESLint (Next.js core web vitals rules), Prettier with Tailwind class sorting |
| Planned   | PostgreSQL, Prisma, Auth.js, Zod, Vercel                                     |

## How it works

### Routing and languages

```
GET /         proxy.ts reads Accept-Language   ->  307 redirect to /sr or /en
GET /sr       app/[lang]/page.tsx              ->  static HTML, generated at build time
GET /en       app/[lang]/page.tsx              ->  static HTML, generated at build time
```

Every page lives under the dynamic `app/[lang]` segment. The root layout sets `<html lang>` (`sr-Latn-RS` or `en-GB`), and `generateStaticParams` lists both languages, so Next.js builds each page once per language ahead of time. Unknown values of `lang` return a 404.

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

Dictionaries are only read in Server Components, so they never end up in the browser bundle. Client Components get just the strings they need. Texts that are functions, like `gallery.open(name)`, are called on the server first, because functions can't be passed as props from a Server Component to a Client Component.

### Current season on a static page

The project has [Cache Components](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents) enabled. With it on, reading the current time while a page is prerendered is an error unless that code either runs on every request or is cached. The season only changes a few times a year, so today's season is cached for a day:

```ts
// src/utils/stay.ts
export async function getCurrentSeasonId() {
  'use cache';
  cacheLife('days');
  return seasonOf(new Date()).id;
}
```

The footer year (`getCurrentYear` in `src/utils/date.ts`) works the same way. The build output confirms it: `/sr` and `/en` stay static, with a revalidation time of one day.

## Getting started

Requires Node.js 24 or newer (see `engines` in `package.json`).

```bash
npm install
npm run dev
```

Then open http://127.0.0.1:5184. On Windows you can also double-click `start.cmd`, which installs the dependencies on first run and opens the browser.

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Development server on http://127.0.0.1:5184          |
| `npm run build`     | Production build                                     |
| `npm run start`     | Serves the production build on http://127.0.0.1:5185 |
| `npm run lint`      | ESLint                                               |
| `npm run typecheck` | TypeScript check without emitting files              |
| `npm run format`    | Prettier, including Tailwind class order             |

## Project structure

```
src/
  app/
    [lang]/
      layout.tsx       root layout: <html lang>, fonts, one static build per language
      page.tsx         home page: loads the dictionary, metadata, page sections
    globals.css        Tailwind import and theme tokens (colors, fonts, spacing, shadows)
    icon.svg           favicon, with favicon.ico as a fallback for older browsers
  components/          page sections (Hero, About, Gallery, Prices, Reviews, Location,
                       Footer), client parts (Header, GalleryGrid, Lightbox) and shared
                       pieces (SectionHead, ButtonLink, LanguageSwitch, Logo, Stars)
  data/apartment.ts    content that doesn't depend on the language: photos, amenities,
                       seasons and prices, reviews, nearby places, contact, map links
  i18n/
    config.ts          supported languages and the hasLocale type guard
    sr.ts, en.ts       texts; en.ts is typed from sr.ts
    dictionaries.ts    getDictionary(lang)
  utils/
    format.ts          Serbian plural forms, prices, ratings and dates
    stay.ts            season of a date, today's season (cached)
    date.ts            current year for the footer (cached)
  proxy.ts             redirects / to /sr or /en
docs/                  screenshots for this README
```

## Design

The visual design comes from the earlier landing page and was rewritten from SCSS to Tailwind. Headings use Fraunces and body text uses Manrope. The color palette (paper, ink, muted, primary green and accent brown) and the section spacing are defined once as Tailwind theme tokens in `globals.css`, so components use classes like `bg-paper`, `text-muted` and `py-section` instead of raw values.

## Notes

This is a demo project: the apartment, prices, contact details and reviews are fictional. Photos are from [Unsplash](https://unsplash.com).

## License

No license has been specified. © 2026 Danilo Lukić, all rights reserved.
