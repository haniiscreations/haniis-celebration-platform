import { createBrowserClient } from '@supabase/ssr';

/**
 * Validates whether a given URL string is a valid HTTP/HTTPS URL and not a dummy placeholder.
 */
export function isValidSupabaseUrl(url?: string): url is string {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed.includes('your-supabase-url') ||
    trimmed.includes('placeholder')
  ) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Create a Supabase client for use in Client Components.
 * Uses the public anon key — RLS enforces security.
 * Falls back safely to a non-crashing client during preview/build if unconfigured.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const safeUrl = isValidSupabaseUrl(url)
    ? url!
    : 'https://unconfigured-supabase.haniiscreations.internal';
  const safeAnonKey =
    anonKey && anonKey !== 'your-supabase-anon-key'
      ? anonKey
      : 'dummy-anon-key-placeholder';

  return createBrowserClient(safeUrl, safeAnonKey);
}

