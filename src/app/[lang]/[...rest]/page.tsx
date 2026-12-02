import { notFound } from 'next/navigation';

// Any address under /sr or /en without its own page, e.g. /sr/nepostoji, ends up here
// and shows ../not-found.tsx in the website's language and design, with a 404 status.
export default function UnknownPage() {
  notFound();
}
