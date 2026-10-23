import { createAdminClient, createClient } from '@/lib/supabase/server';

export interface ActivityLogParams {
  userId?: string;
  action: string;
  entityType: 'enquiry' | 'quotation' | 'event' | 'profile' | 'service' | 'auth';
  entityId?: string;
  details?: Record<string, any>;
  ipAddress?: string;
}

/**
 * Logs an administrative action to public.admin_activity_log.
 * Never stores passwords or sensitive credentials.
 */
export async function logAdminActivity(params: ActivityLogParams) {
  try {
    const supabase = await createAdminClient();

    // Sanitize details if any sensitive keys are present
    const sanitizedDetails = params.details ? { ...params.details } : {};
    delete sanitizedDetails.password;
    delete sanitizedDetails.token;
    delete sanitizedDetails.secret;

    await supabase.from('admin_activity_log').insert({
      user_id: params.userId || null,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId || null,
      details: sanitizedDetails,
      ip_address: params.ipAddress || null,
    });
  } catch (error) {
    // Non-blocking log failure
    console.error('[AdminActivityLogger] Failed to write log:', error);
  }
}
