/**
 * Primary Canonical Site Configuration for Haniis Creations.
 *
 * Production Canonical Domain: https://www.bookthecelebrations.com
 * Apex Domain (redirected by Cloudflare / DNS / Vercel to www): https://bookthecelebrations.com
 */

export const CANONICAL_ORIGIN = 'https://www.bookthecelebrations.com';

/**
 * Normalizes and returns the verified canonical site URL.
 * Strictly guarantees that production SEO assets (sitemaps, robots.txt, canonical URLs,
 * and JSON-LD schema) always resolve to https://www.bookthecelebrations.com,
 * preventing accidental leaks of local development hosts or deprecated legacy domains.
 */
export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (
    !envUrl ||
    envUrl.includes('localhost') ||
    envUrl.includes('127.0.0.1') ||
    envUrl.includes('haniiscreations.com')
  ) {
    return CANONICAL_ORIGIN;
  }
  // Strip trailing slashes
  return envUrl.replace(/\/+$/, '');
}

/**
 * Returns an absolute canonical HTTPS URL for a given relative path.
 * Guarantees standard canonical formatting on the primary www production domain.
 */
export function absoluteUrl(path: string = ''): string {
  const base = getSiteUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') {
    return base;
  }
  return `${base}${cleanPath}`;
}

export const SITE_CONFIG = {
  name: 'Haniis Creations',
  legalName: 'Haniis Creations Pvt. Ltd.',
  canonicalOrigin: CANONICAL_ORIGIN,
  title: 'Haniis Creations — One Stop Solution for Every Celebration',
  description:
    "Haniis Creations Pvt. Ltd. is Hyderabad's premier celebration platform. Plan, customize, and book weddings, birthdays, corporate events and more. Expert decoration, entertainment, photography & designer studio services.",
  keywords: [
    'event planners Hyderabad',
    'wedding planners Hyderabad',
    'birthday decorators Hyderabad',
    'event management Hyderabad',
    'celebration planner Hyderabad',
    'wedding decoration Hyderabad',
    'entertainment for events Hyderabad',
    'Haniis Creations',
    'Book The Celebrations',
  ],
  ogImage: '/og-image.jpg',
  logo: '/logo.png',
  locale: 'en_IN',
};
