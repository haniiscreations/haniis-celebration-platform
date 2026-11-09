import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@haniis/config';

/**
 * Robots.txt generator for Haniis Creations.
 *
 * Directs search crawlers to public indexable content and points to the
 * canonical sitemap at https://www.bookthecelebrations.com/sitemap.xml.
 * Disallows administrative, auth, internal APIs, and private client quotations.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/admin/',
          '/api/',
          '/dashboard',
          '/dashboard/',
          '/leads',
          '/leads/',
          '/events',
          '/events/',
          '/quotations',
          '/quotations/',
          '/activity',
          '/activity/',
          '/quote/',
          '/login',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/admin',
          '/admin/',
          '/api/',
          '/dashboard',
          '/dashboard/',
          '/leads',
          '/leads/',
          '/events',
          '/events/',
          '/quotations',
          '/quotations/',
          '/activity',
          '/activity/',
          '/quote/',
          '/login',
        ],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
