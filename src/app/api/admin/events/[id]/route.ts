import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { logAdminActivity } from '@/lib/audit/logger';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { status, venue, notes, payment_status } = body;

  const updateData: Record<string, any> = {};
  if (status !== undefined) updateData.status = status;
  if (venue !== undefined) updateData.venue = venue;
  if (notes !== undefined) updateData.notes = notes;
  if (payment_status !== undefined) updateData.payment_status = payment_status;

  const { data: updatedEvent, error } = await supabase
    .from('events')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity({
    userId: user.id,
    action: 'EVENT_UPDATED',
    entityType: 'event',
    entityId: id,
    details: {
      updatedFields: Object.keys(updateData),
      status,
    },
  });

  return NextResponse.json({ success: true, event: updatedEvent });
}
