import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { logAdminActivity } from '@/lib/audit/logger';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();

  // Check auth
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Get current user profile for role checks
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .single();

  const userRole = profile?.role || 'content_manager';

  // Parse update payload
  const body = await request.json();
  const {
    lead_status,
    assigned_staff,
    follow_up_date,
    notes,
    quote_amount,
    payment_status,
  } = body;

  const updateData: Record<string, any> = {};

  if (lead_status !== undefined) updateData.lead_status = lead_status;
  if (assigned_staff !== undefined) updateData.assigned_staff = assigned_staff || null;
  if (follow_up_date !== undefined) updateData.follow_up_date = follow_up_date || null;
  if (notes !== undefined) updateData.notes = notes;
  if (quote_amount !== undefined) updateData.quote_amount = quote_amount ? parseFloat(quote_amount) : null;
  if (payment_status !== undefined) updateData.payment_status = payment_status;

  const { data: updatedLead, error: updateError } = await supabase
    .from('enquiries')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (updateError) {
    console.error('[API/leads/update] DB error:', updateError);
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  // Log administrative activity to admin_activity_log
  await logAdminActivity({
    userId: user.id,
    action: 'LEAD_UPDATED',
    entityType: 'enquiry',
    entityId: id,
    details: {
      updatedFields: Object.keys(updateData),
      leadStatus: lead_status,
      assignedStaff: assigned_staff,
      updatedBy: profile?.full_name || user.email,
    },
  });

  return NextResponse.json({ success: true, lead: updatedLead });
}
