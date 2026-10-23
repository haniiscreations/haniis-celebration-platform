import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { FileText, Plus, ChevronRight, Calendar, UserCheck } from 'lucide-react';
import { formatDate, formatCurrency } from '@haniis/core';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Quotations Management',
};

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; border: string }> = {
  draft: { label: 'Draft', bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  sent: { label: 'Sent to Client', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  accepted: { label: 'Accepted', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  rejected: { label: 'Rejected', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  expired: { label: 'Expired', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

export default async function QuotationsPage() {
  const supabase = await createClient();

  const { data: quotationsData } = await supabase
    .from('quotations')
    .select(`
      id,
      quotation_number,
      customer_name,
      customer_phone,
      event_type,
      event_date,
      total,
      advance_amount,
      balance_amount,
      status,
      created_at,
      profiles:created_by (
        full_name
      )
    `)
    .order('created_at', { ascending: false });

  const quotations = (quotationsData as any[]) || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Quotations &amp; Proposals
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create, track, and manage customer celebration quotes and payment terms.
          </p>
        </div>

        <Link
          href="/quotations/new"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>New Quotation</span>
        </Link>
      </div>

      {/* Quotations Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Quote Number</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Occasion &amp; Date</th>
                <th className="py-3 px-4">Quote Total</th>
                <th className="py-3 px-4">Advance</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Created Date</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quotations.map((quo) => {
                const status = STATUS_CONFIG[quo.status] ?? {
                  label: 'Draft',
                  bg: 'bg-slate-50',
                  text: 'text-slate-700',
                  border: 'border-slate-200',
                };

                return (
                  <tr key={quo.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      <Link
                        href={`/quotations/${quo.id}`}
                        className="hover:text-haniis-600 hover:underline"
                      >
                        {quo.quotation_number}
                      </Link>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900">{quo.customer_name}</p>
                      <p className="text-[11px] text-slate-500">{quo.customer_phone || '—'}</p>
                    </td>

                    <td className="py-3.5 px-4 capitalize font-medium text-slate-700">
                      <p>{quo.event_type?.replace(/-/g, ' ') || 'Custom Event'}</p>
                      <p className="text-[10px] text-slate-400">
                        {quo.event_date ? formatDate(quo.event_date) : 'Date TBD'}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {formatCurrency(quo.total)}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {formatCurrency(quo.advance_amount)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={cn(
                          'inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold border',
                          status.bg,
                          status.text,
                          status.border
                        )}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500">
                      {formatDate(quo.created_at)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/quotations/${quo.id}`}
                        className="inline-flex items-center gap-1 font-bold text-xs text-haniis-600 hover:text-haniis-700 hover:underline"
                      >
                        View
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {quotations.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No quotations generated yet. Click &quot;New Quotation&quot; to prepare a proposal.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
