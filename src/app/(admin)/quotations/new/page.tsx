import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { QuotationForm } from '@/components/quotations/quotation-form';
import { ArrowLeft, FileText } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Prepare Quotation',
};

export default async function NewQuotationPage({
  searchParams,
}: {
  searchParams: Promise<{
    leadId?: string;
    customerName?: string;
  }>;
}) {
  const { leadId, customerName } = await searchParams;
  const supabase = await createClient();

  let initialCustomerPhone = '';
  let initialCustomerEmail = '';
  let initialEventType = '';
  let initialEventDate = '';
  let initialEventLocation = '';

  if (leadId) {
    const { data: lead } = await supabase
      .from('enquiries')
      .select('*')
      .eq('id', leadId)
      .single();

    if (lead) {
      initialCustomerPhone = lead.phone || '';
      initialCustomerEmail = lead.email || '';
      initialEventType = lead.event_type || '';
      initialEventDate = lead.event_date || '';
      initialEventLocation = lead.location || '';
    }
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <Link
          href={leadId ? `/leads/${leadId}` : '/quotations'}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {leadId ? 'Back to Lead' : 'Back to Quotations'}
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <FileText className="h-6 w-6 text-haniis-600" />
          <span>Prepare Celebration Quotation</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Build an itemized quotation proposal for the customer with tax, discount, and payment milestones.
        </p>
      </div>

      <QuotationForm
        initialLeadId={leadId}
        initialCustomerName={customerName}
        initialCustomerPhone={initialCustomerPhone}
        initialCustomerEmail={initialCustomerEmail}
        initialEventType={initialEventType}
        initialEventDate={initialEventDate}
        initialEventLocation={initialEventLocation}
      />
    </div>
  );
}
