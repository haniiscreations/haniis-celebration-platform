import * as React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { QuotationActions } from '@/components/quotations/quotation-actions';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { formatDate, formatCurrency } from '@haniis/core';
import { COMPANY_INFO, CANONICAL_ORIGIN } from '@haniis/config';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Quotation Details',
};

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; border: string }> = {
  draft: { label: 'Draft', bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  sent: { label: 'Sent to Client', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  accepted: { label: 'Accepted', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  rejected: { label: 'Rejected', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  expired: { label: 'Expired', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

export default async function QuotationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: quotationData, error } = await supabase
    .from('quotations')
    .select(`
      *,
      profiles:created_by (
        full_name,
        email
      )
    `)
    .eq('id', id)
    .single();

  if (error || !quotationData) {
    notFound();
  }

  // Fetch line items
  const { data: itemsData } = await supabase
    .from('quotation_items')
    .select('*')
    .eq('quotation_id', id)
    .order('display_order', { ascending: true });

  const quo = quotationData as any;
  const items = (itemsData as any[]) || [];
  const status = STATUS_CONFIG[quo.status] ?? {
    label: 'Draft',
    bg: 'bg-slate-50',
    text: 'text-slate-700',
    border: 'border-slate-200',
  };

  const webBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_ORIGIN;
  const customerViewUrl = `${webBaseUrl}/quote/${quo.public_token}`;

  return (
    <div className="space-y-6 max-w-4xl mx-auto print:max-w-none print:p-0">
      {/* Top Bar (Hidden on print) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
        <Link
          href="/quotations"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Quotations
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-bold border',
              status.bg,
              status.text,
              status.border
            )}
          >
            {status.label}
          </span>

          <QuotationActions
            quotationNumber={quo.quotation_number}
            customerName={quo.customer_name}
            customerPhone={quo.customer_phone}
            totalAmount={quo.total}
            validityDate={quo.validity_date}
            customerViewUrl={customerViewUrl}
          />
        </div>
      </div>

      {/* Main Printable Quotation Document Sheet */}
      <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-card space-y-8 print:border-none print:shadow-none print:p-0">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-haniis-600 text-white font-bold text-sm">
                <Sparkles className="h-4 w-4" />
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {COMPANY_INFO.name}
              </h1>
            </div>
            <p className="text-xs text-slate-600 font-medium">{COMPANY_INFO.tagline}</p>
            <p className="text-xs text-slate-500 mt-1">
              {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} • {COMPANY_INFO.contact.phone}
            </p>
            <p className="text-xs text-slate-500">{COMPANY_INFO.contact.email}</p>
          </div>

          <div className="text-left sm:text-right">
            <span className="font-mono text-sm font-bold text-haniis-700 bg-haniis-50 px-2.5 py-1 rounded border border-haniis-200">
              {quo.quotation_number}
            </span>
            <p className="text-xs text-slate-500 mt-2">
              Date: <span className="font-medium text-slate-900">{formatDate(quo.created_at)}</span>
            </p>
            {quo.validity_date && (
              <p className="text-xs text-slate-500">
                Valid Until:{' '}
                <span className="font-medium text-slate-900">{formatDate(quo.validity_date)}</span>
              </p>
            )}
          </div>
        </div>

        {/* Client & Event Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 rounded-xl p-5 border border-slate-100 print:bg-transparent print:border-slate-200">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quotation Prepared For
            </span>
            <p className="text-sm font-bold text-slate-900 mt-1">{quo.customer_name}</p>
            {quo.customer_phone && <p className="text-xs text-slate-600">{quo.customer_phone}</p>}
            {quo.customer_email && <p className="text-xs text-slate-600">{quo.customer_email}</p>}
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Celebration Details
            </span>
            <p className="text-sm font-bold text-slate-900 capitalize mt-1">
              {quo.event_type?.replace(/-/g, ' ') || 'Special Celebration'}
            </p>
            <p className="text-xs text-slate-600">
              Date: {quo.event_date ? formatDate(quo.event_date) : 'Flexible'}
            </p>
            {quo.event_location && (
              <p className="text-xs text-slate-600">Location: {quo.event_location}</p>
            )}
          </div>
        </div>

        {/* Itemized Table */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Itemized Celebration Scope
          </h2>

          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-[11px] font-bold text-slate-700 uppercase tracking-wider border-b border-slate-200 print:bg-slate-50">
              <tr>
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">Service / Description</th>
                <th className="py-2.5 px-3 text-center">Qty</th>
                <th className="py-2.5 px-3 text-right">Unit Price</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item, index) => (
                <tr key={item.id}>
                  <td className="py-3 px-3 text-slate-400">{index + 1}</td>
                  <td className="py-3 px-3">
                    <p className="font-bold text-slate-900">{item.service_name}</p>
                    {item.description && (
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center text-slate-700">{item.quantity}</td>
                  <td className="py-3 px-3 text-right text-slate-700">
                    {formatCurrency(item.unit_price)}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-slate-900">
                    {formatCurrency(item.total_price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Breakdown */}
        <div className="flex justify-end pt-4 border-t border-slate-200">
          <div className="w-full max-w-xs space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(quo.subtotal)}</span>
            </div>

            {quo.discount_amount > 0 && (
              <div className="flex justify-between text-red-600">
                <span>Discount ({quo.discount_percent}%)</span>
                <span className="font-semibold">- {formatCurrency(quo.discount_amount)}</span>
              </div>
            )}

            {quo.tax_amount > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>GST Tax ({quo.tax_percent}%)</span>
                <span className="font-semibold text-slate-900">+ {formatCurrency(quo.tax_amount)}</span>
              </div>
            )}

            <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-bold text-slate-900">
              <span>Total Quotation</span>
              <span className="text-base text-haniis-700">{formatCurrency(quo.total)}</span>
            </div>

            <div className="flex justify-between text-slate-600 pt-1">
              <span>Advance Required</span>
              <span className="font-semibold">{formatCurrency(quo.advance_amount)}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Balance on Completion</span>
              <span className="font-semibold">{formatCurrency(quo.balance_amount)}</span>
            </div>
          </div>
        </div>

        {/* Terms */}
        {quo.terms && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2 text-xs print:bg-transparent">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Terms &amp; Payment Schedule
            </span>
            <p className="text-slate-700 whitespace-pre-wrap leading-relaxed font-mono">
              {quo.terms}
            </p>
          </div>
        )}

        {/* Footer info for print */}
        <div className="hidden print:block pt-8 text-center text-[10px] text-slate-400 border-t border-slate-200">
          <p>Haniis Creations Pvt. Ltd. • Hyderabad, Telangana • {COMPANY_INFO.contact.phone} • {COMPANY_INFO.contact.email}</p>
          <p className="mt-0.5">Thank you for choosing Haniis Creations to craft your celebration.</p>
        </div>
      </div>
    </div>
  );
}
