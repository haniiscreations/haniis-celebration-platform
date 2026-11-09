import type { MetadataRoute } from 'next';
import {
  CELEBRATION_TYPES,
  SERVICE_CATEGORIES,
  absoluteUrl,
} from '@haniis/config';

/**
 * Production XML Sitemap generator for Haniis Creations.
 * Canonical Domain: https://www.bookthecelebrations.com
 *
 * Preserves the 28 verified, public, indexable routes:
 * - 8 Static Core Pages (/, /celebrations, /services, /packages, /gallery, /plan, /contact, /about)
 * - 13 Dynamic Celebration Pages (/celebrations/[slug])
 * - 7 Dynamic Service Category Pages (/services/[category])
 *
 * Artificial build-time timestamps, priorities, and change frequencies are omitted
 * per Google Search quality guidelines.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Static Core Routes (8 routes)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/') },
    { url: absoluteUrl('/celebrations') },
    { url: absoluteUrl('/services') },
    { url: absoluteUrl('/packages') },
    { url: absoluteUrl('/gallery') },
    { url: absoluteUrl('/plan') },
    { url: absoluteUrl('/contact') },
    { url: absoluteUrl('/about') },
  ];

  // 2. Dynamic Celebration Occasions (13 routes)
  const celebrationRoutes: MetadataRoute.Sitemap = CELEBRATION_TYPES.map((ct) => ({
    url: absoluteUrl(`/celebrations/${ct.id}`),
  }));

  // 3. Dynamic Service Categories (7 routes)
  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_CATEGORIES.map((sc) => ({
    url: absoluteUrl(`/services/${sc.id}`),
  }));

  // Total: Exactly 28 verified canonical routes
  return [...staticRoutes, ...celebrationRoutes, ...serviceRoutes];
}
