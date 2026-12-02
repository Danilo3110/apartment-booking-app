import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// /robots.txt: the website is open to search engines, the admin and the API aren't.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
