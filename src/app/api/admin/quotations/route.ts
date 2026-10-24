import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { logAdminActivity } from '@/lib/audit/logger';

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const {
    enquiry_id,
    customer_name,
    customer_email,
    customer_phone,
    event_type,
    event_date,
    event_location,
    subtotal,
    discount_percent,
    discount_amount,
    tax_percent,
    tax_amount,
    total,
    advance_amount,
    balance_amount,
    terms,
    validity_date,
    notes,
    items,
  } = body;

  if (!customer_name || !items || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json(
      { error: 'Customer name and at least one quotation line item are required.' },
      { status: 400 }
    );
  }

  // Generate Quotation Number: QUO-YYYYMMDD-XXXX
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const quotationNumber = `QUO-${dateStr}-${randomSuffix}`;

  // Insert quotation
  const { data: quotation, error: quoError } = await supabase
    .from('quotations')
    .insert({
      quotation_number: quotationNumber,
      enquiry_id: enquiry_id || null,
      customer_name,
      customer_email: customer_email || null,
      customer_phone: customer_phone || null,
      event_type: event_type || null,
      event_date: event_date || null,
      event_location: event_location || null,
      subtotal: subtotal || 0,
      discount_percent: discount_percent || 0,
      discount_amount: discount_amount || 0,
      tax_percent: tax_percent || 0,
      tax_amount: tax_amount || 0,
      total: total || 0,
      advance_amount: advance_amount || 0,
      balance_amount: balance_amount || 0,
      terms: terms || null,
      validity_date: validity_date || null,
      notes: notes || null,
      status: 'sent',
      created_by: user.id,
    })
    .select()
    .single();

  if (quoError) {
    console.error('[API/quotations] DB error inserting quotation:', quoError);
    return NextResponse.json({ error: quoError.message }, { status: 500 });
  }

  // Insert quotation items
  const quotationItems = items.map((item: any, idx: number) => ({
    quotation_id: quotation.id,
    service_name: item.service_name,
    description: item.description || null,
    quantity: item.quantity || 1,
    unit_price: item.unit_price || 0,
    total_price: (item.quantity || 1) * (item.unit_price || 0),
    display_order: idx,
  }));

  const { error: itemsError } = await supabase
    .from('quotation_items')
    .insert(quotationItems);

  if (itemsError) {
    console.error('[API/quotations] DB error inserting items:', itemsError);
    const { error: rollbackError } = await supabase
      .from('quotations')
      .delete()
      .eq('id', quotation.id);

    if (rollbackError) {
      console.error('[API/quotations] Failed to roll back incomplete quotation:', rollbackError);
    }

    return NextResponse.json(
      { error: 'The quotation could not be saved. Please try again.' },
      { status: 500 }
    );
  }

  // Audit activity log
  await logAdminActivity({
    userId: user.id,
    action: 'QUOTATION_CREATED',
    entityType: 'quotation',
    entityId: quotation.id,
    details: {
      quotationNumber,
      customerName: customer_name,
      totalAmount: total,
      itemCount: items.length,
    },
  });

  return NextResponse.json({ success: true, quotation }, { status: 201 });
}
