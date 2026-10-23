import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

function isValidSupabaseUrl(url?: string): url is string {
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
 * Supabase middleware for session refresh.
 * Must be called in the Next.js middleware chain.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!isValidSupabaseUrl(supabaseUrl) || !supabaseKey || supabaseKey === 'your-supabase-anon-key') {
    return supabaseResponse;
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session if expired
  let user = null;
  try {
    const authResult = await supabase.auth.getUser();
    user = authResult.data?.user;
  } catch {
    user = null;
  }

  const pathname = request.nextUrl.pathname;

  // Helper to sanitize internal redirect targets (prevents open-redirect attacks)
  const sanitizeRedirect = (target: string | null): string => {
    if (!target) return '/dashboard';
    if (target.startsWith('/') && !target.startsWith('//') && !target.includes('\\')) {
      return target;
    }
    return '/dashboard';
  };

  const isProtectedAdminRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/leads') ||
    pathname.startsWith('/quotations') ||
    pathname.startsWith('/events') ||
    pathname.startsWith('/activity');

  if (!user && isProtectedAdminRoute) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirectTo', sanitizeRedirect(pathname));
    return NextResponse.redirect(url);
  }

  if (user && pathname === '/login') {
    const requestedRedirect = request.nextUrl.searchParams.get('redirectTo');
    const destination = sanitizeRedirect(requestedRedirect);
    const url = request.nextUrl.clone();
    url.pathname = destination;
    url.searchParams.delete('redirectTo');
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

