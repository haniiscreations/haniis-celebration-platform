import * as React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { LeadActionsPanel } from '@/components/leads/lead-actions-panel';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Wallet,
  Phone,
  MessageCircle,
  Mail,
  Sparkles,
  FileText,
  Clock,
  Layers,
  UserCheck,
} from 'lucide-react';
import {
  formatDate,
  formatCurrency,
  formatGuestCount,
  formatBudget,
  BudgetInput,
} from '@haniis/core';
import { CELEBRATION_TYPES, SERVICES, COMPANY_INFO } from '@haniis/config';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Lead Details',
};

const STATUS_BADGES: Record<string, { label: string; bg: string; text: string; border: string }> = {
  new: { label: 'New Lead', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  contacted: { label: 'Contacted', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  requirement_confirmed: { label: 'Requirement Confirmed', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  quote_preparing: { label: 'Quote Preparing', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  quote_sent: { label: 'Quote Sent', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  negotiation: { label: 'Negotiation', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  advance_paid: { label: 'Advance Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  confirmed: { label: 'Confirmed Booking', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  event_completed: { label: 'Event Completed', bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  closed: { label: 'Closed', bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  cancelled: { label: 'Cancelled', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
};

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  // Fetch lead with assigned staff
  const { data: leadData, error } = await supabase
    .from('enquiries')
    .select(`
      *,
      profiles:assigned_staff (
        full_name,
        email,
        phone
      )
    `)
    .eq('id', id)
    .single();

  if (error || !leadData) {
    notFound();
  }

  // Fetch active staff list
  const { data: staffList } = await supabase
    .from('profiles')
    .select('id, full_name')
    .eq('is_active', true)
    .order('full_name', { ascending: true });

  const lead = leadData as any;
  const statusInfo = STATUS_BADGES[lead.lead_status] ?? {
    label: 'Lead',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  };

  const celebration = CELEBRATION_TYPES.find((c) => c.id === lead.event_type);
  const celebrationName = celebration?.name || lead.event_type;
  const celebrationIcon = celebration?.icon || '🎉';

  // Format budget for display
  const budgetObj: BudgetInput =
    lead.budget_type === 'exact'
      ? { type: 'exact', amount: lead.budget_amount || 0 }
      : lead.budget_type === 'approximate'
      ? { type: 'approximate', amount: lead.budget_amount || 0 }
      : lead.budget_type === 'range'
      ? { type: 'range', min: lead.budget_min || 0, max: lead.budget_max || 0 }
      : lead.budget_type === 'flexible'
      ? { type: 'flexible' }
      : { type: 'unknown' };

  // Selected services list from config
  const selectedServiceObjs = (lead.selected_services || [])
    .map((sId: string) => SERVICES.find((s) => s.id === sId))
    .filter(Boolean);

  // Prefilled WhatsApp link
  const waPhone = (lead.whatsapp || lead.phone || '').replace(/[^0-9]/g, '');
  const waPrefill = encodeURIComponent(
    `Hello ${lead.customer_name}, this is from Haniis Creations regarding your enquiry (${lead.enquiry_id}) for ${celebrationName}. How can we assist you with your celebration planning today?`
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Back button & top bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/leads"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leads Pipeline
        </Link>

        <span
          className={cn(
            'rounded-full px-3 py-1 text-xs font-bold border',
            statusInfo.bg,
            statusInfo.text,
            statusInfo.border
          )}
        >
          {statusInfo.label}
        </span>
      </div>

      {/* Customer Header Dossier */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white font-extrabold text-lg shrink-0">
            {lead.customer_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-900">
                {lead.customer_name}
              </h1>
              <span className="font-mono text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                {lead.enquiry_id}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Received on {formatDate(lead.created_at)} • Source:{' '}
              <span className="font-semibold capitalize">{lead.source || 'Website'}</span>
            </p>
          </div>
        </div>

        {/* Quick Contact Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={`tel:${lead.phone}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-slate-600" />
            <span>Call {lead.phone}</span>
          </a>

          {waPhone && (
            <a
              href={`https://wa.me/91${waPhone.slice(-10)}?text=${waPrefill}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-xs font-semibold text-white hover:bg-[#20BD5A] transition-colors shadow-sm"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Client</span>
            </a>
          )}

          {lead.email && (
            <a
              href={`mailto:${lead.email}?subject=Haniis%20Creations%20Proposal%20-%20${lead.enquiry_id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-slate-600" />
              <span>Email</span>
            </a>
          )}
        </div>
      </div>

      {/* Main Grid: Details Left, Actions Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Blueprint & Scope */}
        <div className="lg:col-span-2 space-y-6">
          {/* Celebration Specs Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-5">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Celebration Scope &amp; Specifications
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-semibold uppercase text-slate-500 block">
                  Occasion
                </span>
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1 mt-1">
                  <span>{celebrationIcon}</span>
                  <span>{celebrationName}</span>
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-semibold uppercase text-slate-500 block">
                  Event Date
                </span>
                <span className="text-xs font-bold text-slate-900 mt-1 block">
                  {lead.event_date ? formatDate(lead.event_date) : 'Flexible'}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-semibold uppercase text-slate-500 block">
                  Location
                </span>
                <span className="text-xs font-bold text-slate-900 mt-1 block">
                  {lead.location || 'Hyderabad'}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-semibold uppercase text-slate-500 block">
                  Guest Count
                </span>
                <span className="text-xs font-bold text-slate-900 mt-1 block">
                  {lead.guest_count ? `~${formatGuestCount(lead.guest_count)}` : 'TBD'}
                </span>
              </div>
            </div>

            {/* Budget Display */}
            <div className="p-3.5 rounded-lg bg-amber-50/60 border border-amber-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Wallet className="h-4 w-4 text-amber-700" />
                <div>
                  <span className="text-[10px] font-bold uppercase text-amber-800">
                    Customer Budget Preference
                  </span>
                  <p className="text-xs font-bold text-slate-900">
                    {formatBudget(budgetObj)}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-semibold capitalize text-amber-800 bg-white px-2 py-0.5 rounded border border-amber-200">
                {lead.budget_type || 'Flexible'}
              </span>
            </div>
          </div>

          {/* Selected Services Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900">
                Requested Services ({selectedServiceObjs.length})
              </h2>
            </div>

            {selectedServiceObjs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedServiceObjs.map((svc: any) => (
                  <div
                    key={svc.id}
                    className="p-3 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900">{svc.name}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {svc.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-3 italic">
                No specific services tagged in initial form. Full service scope to be confirmed during client discussion.
              </p>
            )}
          </div>

          {/* Customer Requirements & Notes */}
          {lead.requirements && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-3">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                Customer Message &amp; Special Requests
              </h2>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                {lead.requirements}
              </div>
            </div>
          )}
        </div>

        {/* Right 1 Col: CRM Operations & Staff Assignment Panel */}
        <div>
          <LeadActionsPanel
            leadId={lead.id}
            enquiryId={lead.enquiry_id}
            customerName={lead.customer_name}
            currentStatus={lead.lead_status}
            currentAssignedStaff={lead.assigned_staff}
            currentFollowUpDate={lead.follow_up_date}
            currentNotes={lead.notes}
            currentQuoteAmount={lead.quote_amount}
            currentPaymentStatus={lead.payment_status}
            staffList={staffList || []}
          />
        </div>
      </div>
    </div>
  );
}
