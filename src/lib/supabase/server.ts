import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isValidSupabaseUrl } from './client';

/**
 * Create a Supabase client for use in Server Components, Server Actions, and Route Handlers.
 * Manages cookies for auth session persistence.
 * Protects against TypeError: Invalid URL when credentials are not yet configured.
 */
export async function createClient() {
  const cookieStore = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const safeUrl = isValidSupabaseUrl(url)
    ? url!
    : 'https://unconfigured-supabase.haniiscreations.internal';
  const safeAnonKey =
    anonKey && anonKey !== 'your-supabase-anon-key'
      ? anonKey
      : 'dummy-anon-key-placeholder';

  return createServerClient(
    safeUrl,
    safeAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component — safe to ignore if middleware handles sessions.
          }
        },
      },
    }
  );
}

/**
 * Creates a privileged service-role server client for server-only operations
 * (e.g. system activity logging, administrative user profile synchronization).
 * Never leaks credentials to the client.
 */
export async function createAdminClient() {
  const cookieStore = await cookies();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!isValidSupabaseUrl(url) || !serviceRoleKey || serviceRoleKey.includes('placeholder')) {
    throw new Error(
      'SUPABASE_SERVICE_ROLE_KEY and a valid NEXT_PUBLIC_SUPABASE_URL are required for privileged admin operations but are not configured in the environment.'
    );
  }

  return createServerClient(
    url!,
    serviceRoleKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Safe to ignore in server components
          }
        },
      },
    }
  );
}


