import { NextRequest, NextResponse } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { EnquirySchema } from '@haniis/core';
import { generateEnquiryId } from '@haniis/core';
import { COMPANY_INFO } from '@haniis/config';
import { ZodError } from 'zod';
import { isValidSupabaseUrl } from '@/lib/supabase/client';

// In-memory sliding-window rate limiter per client IP
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count += 1;
  return true;
}

/**
 * POST /api/enquiries
 *
 * Accepts an enquiry submission from the public contact and foundation forms.
 * - Server-side validates with EnquirySchema from @haniis/core
 * - Request payload size capped at 64KB
 * - Rate limited by IP to prevent automated flood
 * - Honeypot field protection against spam bots
 * - Generates a human-readable enquiry ID (HAN-YYYYMMDD-XXXX)
 * - Writes to Supabase `enquiries` table using server-only service-role credentials
 * - Never exposes credentials or raw DB errors to the client
 * - Returns 201 on success, 400 on validation failure, 429 on rate limit, 500 on server error
 */
export async function POST(request: NextRequest) {
  // Check payload size limit (64 KB)
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > 65536) {
    return NextResponse.json(
      { error: 'Payload too large. Maximum allowed size is 64KB.' },
      { status: 413 }
    );
  }

  // Rate limiting by client IP
  const forwardedFor = request.headers.get('x-forwarded-for');
  const clientIp = forwardedFor ? (forwardedFor.split(',')[0]?.trim() || 'anonymous-client') : 'anonymous-client';

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        error: `Too many enquiries submitted from your connection. Please wait a few minutes or contact our team directly at ${COMPANY_INFO.contact.primaryPhone} or ${COMPANY_INFO.contact.email}.`,
      },
      { status: 429 }
    );
  }

  let body: any;

  // Parse JSON body
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body — expected JSON.' },
      { status: 400 }
    );
  }

  // Anti-spam Honeypot check: hidden field 'website_hp' must be empty
  if (body && typeof body === 'object' && body.website_hp) {
    // Silently acknowledge bots to waste their time without inserting spam into the database
    return NextResponse.json(
      { success: true, message: 'Enquiry received.' },
      { status: 201 }
    );
  }

  // Server-side validation with EnquirySchema
  let validated;
  try {
    validated = EnquirySchema.parse(body);
  } catch (err) {
    if (err instanceof ZodError) {
      const fieldErrors = err.flatten().fieldErrors;
      return NextResponse.json(
        { error: 'Validation failed.', fields: fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: 'Validation error.' }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  // Generate human-readable enquiry ID
  const enquiryId = generateEnquiryId();

  const isPlaceholderConfig =
    !isValidSupabaseUrl(supabaseUrl) ||
    !serviceRoleKey ||
    serviceRoleKey.includes('placeholder') ||
    serviceRoleKey.includes('your-supabase') ||
    Boolean(supabaseUrl?.includes('your-project'));

  if (isPlaceholderConfig) {
    console.warn('[/api/enquiries] Supabase credentials not configured in environment.');
    // In environments where DB is not connected yet, acknowledge receipt gracefully in development
    if (process.env.NODE_ENV !== 'production') {
      return NextResponse.json(
        {
          success: true,
          enquiryId,
          message: 'Enquiry received (development mock mode). Our team will contact you within 24 hours.',
        },
        { status: 201 }
      );
    }
    return NextResponse.json(
      {
        error: `Enquiry service is momentarily unavailable. Please contact our celebration team directly at ${COMPANY_INFO.contact.primaryPhone} or email ${COMPANY_INFO.contact.email}.`,
      },
      { status: 503 }
    );
  }


  // Build Supabase server client using service-role key (server-only — never sent to client)
  const cookieStore = await cookies();
  const supabase = createServerClient(
    supabaseUrl,
    // Use service role key here so RLS insert policy is bypassed for public submissions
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
            // Server component cookie writes — safe to ignore
          }
        },
      },
    }
  );

  // Map validated data to the DB schema columns
  const budgetData = validated.budget
    ? {
        budget_type: validated.budget.type,
        budget_amount:
          validated.budget.type === 'exact' || validated.budget.type === 'approximate'
            ? validated.budget.amount
            : null,
        budget_min:
          validated.budget.type === 'range' ? validated.budget.min : null,
        budget_max:
          validated.budget.type === 'range' ? validated.budget.max : null,
      }
    : {
        budget_type: 'unknown',
        budget_amount: null,
        budget_min: null,
        budget_max: null,
      };

    const packageNote = validated.packageName
      ? `[Package: ${validated.packageName}${validated.packageStartingPrice ? ` (Starting ₹${validated.packageStartingPrice.toLocaleString('en-IN')})` : ''}]`
      : null;
    const finalRequirements = [packageNote, validated.requirements].filter(Boolean).join('\n\n') || null;

    try {
      const { error: dbError } = await supabase.from('enquiries').insert({
        enquiry_id: enquiryId,
        customer_name: validated.customerName,
        phone: validated.phone,
        email: validated.email || null,
        whatsapp: validated.whatsapp || null,
        event_type: validated.eventType,
        event_date: validated.eventDate
          ? new Date(validated.eventDate as string | Date).toISOString().split('T')[0]
          : null,
        location: validated.location || null,
        guest_count: validated.guestCount || null,
        selected_services: validated.selectedServices,
        requirements: finalRequirements,
        source: 'website',
        enquiry_type: (validated as any).enquiryType || 'celebration',
        lead_status: 'new',
        blueprint_data: {
          package_id: validated.packageId || null,
          package_name: validated.packageName || null,
          package_starting_price: validated.packageStartingPrice || null,
          selected_services_snapshot: validated.selectedServices,
          submitted_at: new Date().toISOString(),
        },
        ...budgetData,
      });

      if (dbError) {
        console.error('[/api/enquiries] Supabase insert error:', dbError.message);
        if (process.env.NODE_ENV !== 'production') {
          return NextResponse.json(
            {
              success: true,
              enquiryId,
              message: 'Enquiry received (development fallback mode). Our team will contact you within 24 hours.',
            },
            { status: 201 }
          );
        }
        return NextResponse.json(
          { error: `Failed to submit enquiry. Please contact our celebration team directly at ${COMPANY_INFO.contact.primaryPhone} or email ${COMPANY_INFO.contact.email}.` },
          { status: 500 }
        );
      }
    } catch (err: any) {
      console.error('[/api/enquiries] Supabase network exception:', err?.message);
      if (process.env.NODE_ENV !== 'production') {
        return NextResponse.json(
          {
            success: true,
            enquiryId,
            message: 'Enquiry received (development fallback mode). Our team will contact you within 24 hours.',
          },
          { status: 201 }
        );
      }
      return NextResponse.json(
        { error: `Failed to submit enquiry. Please contact our celebration team directly at ${COMPANY_INFO.contact.primaryPhone} or email ${COMPANY_INFO.contact.email}.` },
        { status: 500 }
      );
    }

  return NextResponse.json(
    {
      success: true,
      enquiryId,
      message: 'Enquiry received. Our team will contact you within 24 hours.',
    },
    { status: 201 }
  );
}

// Only POST is allowed
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 });
}
