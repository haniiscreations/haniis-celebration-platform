import * as React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Sparkles, Printer, MessageCircle, Calendar, MapPin, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { formatDate, formatCurrency } from '@haniis/core';
import { COMPANY_INFO } from '@haniis/config';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Your Celebration Proposal — Haniis Creations',
  description: 'View your customized celebration quotation and proposal from Haniis Creations.',
  robots: {
    index: false,
    follow: false,
  },
};

interface PublicQuotation {
  id: string;
  quotation_number: string;
  customer_name: string;
  event_type: string | null;
  event_date: string | null;
  event_location: string | null;
  subtotal: number;
  discount_percent: number;
  discount_amount: number;
  tax_percent: number;
  tax_amount: number;
  total: number;
  advance_amount: number;
  balance_amount: number;
  terms: string | null;
  validity_date: string | null;
  status: string;
  created_at: string;
}

interface PublicQuotationItem {
  id: string;
  service_name: string;
  description: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface PublicQuotationResult {
  quotation: PublicQuotation;
  items: PublicQuotationItem[];
}

export default async function CustomerQuotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: publicQuote, error } = await supabase.rpc('get_public_quotation', {
    quotation_token: id,
  });

  const result = publicQuote as PublicQuotationResult | null;
  if (error || !result?.quotation) {
    notFound();
  }

  const quo = result.quotation;
  const items = result.items;

  const waNumber =
    process.env.NEXT_PUBLIC_COMPANY_WHATSAPP?.replace('+', '') ||
    COMPANY_INFO.contact.phone.replace('+', '').replace(/\s+/g, '');

  const waMessage = encodeURIComponent(
    `Hello Haniis Team!\n\n` +
      `I have reviewed my celebration proposal (*${quo.quotation_number}*) for ${quo.customer_name}.\n` +
      `Total: ${formatCurrency(quo.total)}\n\n` +
      `I would like to discuss next steps and booking confirmation.`
  );

  return (
    <div className="min-h-screen bg-surface-muted py-10 sm:py-14 print:bg-white print:py-0">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Customer Action Banner (Hidden on print) */}
        <div className="rounded-2xl bg-gradient-to-r from-haniis-900 to-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-card print:hidden">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-haniis-300 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-haniis-400" />
              <span>Official Celebration Proposal</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold">
              Prepared for {quo.customer_name}
            </h1>
            <p className="text-xs text-haniis-200 mt-1">
              Quotation Ref: <span className="font-mono font-bold text-white">{quo.quotation_number}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="whatsapp"
              size="lg"
              asChild
              className="font-bold shadow-md"
            >
              <a
                href={`https://wa.me/${waNumber}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Discuss / Confirm on WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Printable Proposal Document */}
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12 shadow-card space-y-8 print:border-none print:shadow-none print:p-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 border-b border-border pb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-haniis-600 text-white font-bold text-sm">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h2 className="text-xl font-extrabold text-text-primary tracking-tight">
                  {COMPANY_INFO.name}
                </h2>
              </div>
              <p className="text-xs text-text-secondary font-medium">{COMPANY_INFO.tagline}</p>
              <p className="text-xs text-text-muted mt-1">
                {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} • {COMPANY_INFO.contact.phone}
              </p>
              <p className="text-xs text-text-muted">{COMPANY_INFO.contact.email}</p>
            </div>

            <div className="text-left sm:text-right">
              <span className="font-mono text-sm font-bold text-haniis-700 bg-haniis-50 px-3 py-1 rounded border border-haniis-200">
                {quo.quotation_number}
              </span>
              <p className="text-xs text-text-muted mt-2">
                Issue Date: <span className="font-medium text-text-primary">{formatDate(quo.created_at)}</span>
              </p>
              {quo.validity_date && (
                <p className="text-xs text-text-muted">
                  Valid Until:{' '}
                  <span className="font-medium text-text-primary">{formatDate(quo.validity_date)}</span>
                </p>
              )}
            </div>
          </div>

          {/* Event Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface-muted rounded-xl p-5 border border-border">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Proposal Prepared For
              </span>
              <p className="text-base font-bold text-text-primary mt-1">{quo.customer_name}</p>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Celebration Details
              </span>
              <p className="text-base font-bold text-text-primary capitalize mt-1">
                {quo.event_type?.replace(/-/g, ' ') || 'Special Celebration'}
              </p>
              <p className="text-xs text-text-secondary mt-0.5">
                Date: {quo.event_date ? formatDate(quo.event_date) : 'Flexible'}
              </p>
              {quo.event_location && (
                <p className="text-xs text-text-secondary">Location: {quo.event_location}</p>
              )}
            </div>
          </div>

          {/* Scope Table */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Celebration Services Scope
            </h3>

            <table className="w-full text-left text-xs">
              <thead className="bg-surface-muted text-[11px] font-bold text-text-secondary uppercase tracking-wider border-b border-border">
                <tr>
                  <th className="py-3 px-3">#</th>
                  <th className="py-3 px-3">Service &amp; Specification</th>
                  <th className="py-3 px-3 text-center">Qty</th>
                  <th className="py-3 px-3 text-right">Unit Price</th>
                  <th className="py-3 px-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item, index) => (
                  <tr key={item.id}>
                    <td className="py-3 px-3 text-text-muted">{index + 1}</td>
                    <td className="py-3 px-3">
                      <p className="font-bold text-text-primary">{item.service_name}</p>
                      {item.description && (
                        <p className="text-[11px] text-text-muted mt-0.5">{item.description}</p>
                      )}
                    </td>
                    <td className="py-3 px-3 text-center text-text-secondary">{item.quantity}</td>
                    <td className="py-3 px-3 text-right text-text-secondary">
                      {formatCurrency(item.unit_price)}
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-text-primary">
                      {formatCurrency(item.total_price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Financial Breakdown */}
          <div className="flex justify-end pt-4 border-t border-border">
            <div className="w-full max-w-xs space-y-2 text-xs">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal</span>
                <span className="font-semibold text-text-primary">{formatCurrency(quo.subtotal)}</span>
              </div>

              {quo.discount_amount > 0 && (
                <div className="flex justify-between text-red-600 font-medium">
                  <span>Special Discount ({quo.discount_percent}%)</span>
                  <span>- {formatCurrency(quo.discount_amount)}</span>
                </div>
              )}

              {quo.tax_amount > 0 && (
                <div className="flex justify-between text-text-secondary">
                  <span>GST Tax ({quo.tax_percent}%)</span>
                  <span className="font-semibold text-text-primary">+ {formatCurrency(quo.tax_amount)}</span>
                </div>
              )}

              <div className="border-t border-border pt-2 flex justify-between text-sm font-bold text-text-primary">
                <span>Total Investment</span>
                <span className="text-base text-haniis-700">{formatCurrency(quo.total)}</span>
              </div>

              <div className="flex justify-between text-text-secondary pt-1">
                <span>Advance Required</span>
                <span className="font-semibold text-text-primary">{formatCurrency(quo.advance_amount)}</span>
              </div>

              <div className="flex justify-between text-text-secondary">
                <span>Balance on Event Completion</span>
                <span className="font-semibold text-text-primary">{formatCurrency(quo.balance_amount)}</span>
              </div>
            </div>
          </div>

          {/* Terms */}
          {quo.terms && (
            <div className="rounded-xl border border-border bg-surface-muted p-5 space-y-2 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Payment Terms &amp; Confirmation Schedule
              </span>
              <p className="text-text-secondary whitespace-pre-wrap leading-relaxed font-mono">
                {quo.terms}
              </p>
            </div>
          )}

          {/* Trust Footer */}
          <div className="flex items-center gap-3 rounded-xl bg-haniis-50/60 border border-haniis-200 p-4 text-xs text-haniis-900">
            <ShieldCheck className="h-5 w-5 text-haniis-600 shrink-0" />
            <p>
              Haniis Creations guarantees transparent pricing with zero hidden charges. Our coordinators ensure seamless execution on your celebration day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
