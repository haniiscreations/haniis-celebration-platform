import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import {
  Users,
  Calendar,
  FileText,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { formatDate, formatCurrency } from '@haniis/core';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Operations Dashboard',
};

const STATUS_BADGES: Record<string, { label: string; bg: string; text: string }> = {
  new: { label: 'New Lead', bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700' },
  contacted: { label: 'Contacted', bg: 'bg-purple-50 border-purple-200', text: 'text-purple-700' },
  requirement_confirmed: { label: 'Requirements Confirmed', bg: 'bg-indigo-50 border-indigo-200', text: 'text-indigo-700' },
  quote_preparing: { label: 'Quote Preparing', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700' },
  quote_sent: { label: 'Quote Sent', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700' },
  negotiation: { label: 'Negotiation', bg: 'bg-orange-50 border-orange-200', text: 'text-orange-700' },
  advance_paid: { label: 'Advance Paid', bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  confirmed: { label: 'Confirmed', bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  event_completed: { label: 'Completed', bg: 'bg-slate-50 border-slate-200', text: 'text-slate-700' },
  closed: { label: 'Closed', bg: 'bg-slate-50 border-slate-200', text: 'text-slate-700' },
  cancelled: { label: 'Cancelled', bg: 'bg-red-50 border-red-200', text: 'text-red-700' },
};

export default async function DashboardPage() {
  const supabase = await createClient();

  // Fetch real counts from public.enquiries
  const { data: allLeads, error: leadsError } = await supabase
    .from('enquiries')
    .select('id, enquiry_id, customer_name, phone, event_type, event_date, lead_status, follow_up_date, created_at, budget_amount, quote_amount')
    .order('created_at', { ascending: false });

  // Fetch upcoming events from public.events
  const { data: upcomingEvents } = await supabase
    .from('events')
    .select('id, event_name, customer_name, customer_phone, event_date, status, venue')
    .order('event_date', { ascending: true })
    .limit(5);

  const leads = allLeads || [];
  const events = upcomingEvents || [];

  // Calculate actual metrics from DB data
  const newLeadsCount = leads.filter((l) => l.lead_status === 'new').length;
  const inPipelineCount = leads.filter((l) =>
    ['contacted', 'requirement_confirmed', 'quote_preparing', 'quote_sent', 'negotiation'].includes(l.lead_status)
  ).length;
  const confirmedCount = leads.filter((l) =>
    ['advance_paid', 'confirmed', 'event_completed'].includes(l.lead_status)
  ).length;

  const todayStr = new Date().toISOString().split('T')[0] || '';
  const pendingFollowUps = leads.filter(
    (l) => l.follow_up_date && todayStr && l.follow_up_date <= todayStr && !['confirmed', 'closed', 'cancelled'].includes(l.lead_status)
  );

  const recentLeads = leads.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Welcome & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Operational Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time pipeline metrics, upcoming celebrations, and lead triage
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/leads"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            <Users className="h-4 w-4" />
            View All Leads ({leads.length})
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: New Enquiries */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-subtle flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              New Enquiries
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-900">{newLeadsCount}</span>
            <p className="text-[11px] text-slate-500 mt-1">Awaiting initial staff contact</p>
          </div>
        </div>

        {/* Card 2: Active Pipeline */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-subtle flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              In Pipeline
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-900">{inPipelineCount}</span>
            <p className="text-[11px] text-slate-500 mt-1">Quotes &amp; negotiations in progress</p>
          </div>
        </div>

        {/* Card 3: Converted / Confirmed */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-subtle flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Confirmed Events
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-900">{confirmedCount}</span>
            <p className="text-[11px] text-slate-500 mt-1">Advance paid or active booking</p>
          </div>
        </div>

        {/* Card 4: Action Required */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-subtle flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Due Follow-ups
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-900">
              {pendingFollowUps.length}
            </span>
            <p className="text-[11px] text-slate-500 mt-1">Follow-ups scheduled on or before today</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Leads & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Leads Table */}
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white shadow-subtle overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 p-5">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Recent Customer Enquiries</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">Latest leads captured across website &amp; designer</p>
            </div>
            <Link
              href="/leads"
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1"
            >
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Lead ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Occasion</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentLeads.map((lead) => {
                  const statusInfo = STATUS_BADGES[lead.lead_status] ?? {
                    label: 'Lead',
                    bg: 'bg-slate-50 border-slate-200',
                    text: 'text-slate-700',
                  };

                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">
                        {lead.enquiry_id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-900">{lead.customer_name}</p>
                        <p className="text-[10px] text-slate-500">{lead.phone}</p>
                      </td>
                      <td className="py-3 px-4 capitalize font-medium text-slate-700">
                        {lead.event_type.replace(/-/g, ' ')}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={cn(
                            'inline-block rounded-full px-2 py-0.5 text-[10px] font-bold border',
                            statusInfo.bg,
                            statusInfo.text
                          )}
                        >
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500">
                        {lead.event_date ? formatDate(lead.event_date) : 'Flexible'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/leads/${lead.id}`}
                          className="font-bold text-haniis-600 hover:text-haniis-700 hover:underline"
                        >
                          Manage →
                        </Link>
                      </td>
                    </tr>
                  );
                })}

                {recentLeads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      No customer leads recorded yet. Submissions from the website will appear here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Follow-ups and Upcoming Events */}
        <div className="space-y-6">
          {/* Pending Follow-ups Alert Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-subtle space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900">Due Follow-ups</h3>
            </div>

            {pendingFollowUps.length > 0 ? (
              <div className="space-y-2.5">
                {pendingFollowUps.slice(0, 4).map((f) => (
                  <Link
                    key={f.id}
                    href={`/leads/${f.id}`}
                    className="block rounded-lg border border-amber-100 bg-amber-50/50 p-3 hover:border-amber-200 transition-all"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{f.customer_name}</span>
                      <span className="text-[10px] font-semibold text-amber-800">
                        Due: {formatDate(f.follow_up_date)}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 capitalize">
                      {f.event_type.replace(/-/g, ' ')} • {f.phone}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 py-3 text-center">
                🎉 No overdue follow-ups for today.
              </p>
            )}
          </div>

          {/* Upcoming Events Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Upcoming Events</h3>
              </div>
              <Link href="/events" className="text-[11px] font-semibold text-slate-600 hover:underline">
                View all
              </Link>
            </div>

            {events.length > 0 ? (
              <div className="space-y-2.5">
                {events.map((evt) => (
                  <div
                    key={evt.id}
                    className="rounded-lg border border-slate-100 p-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{evt.event_name}</span>
                      <span className="text-[10px] text-slate-500">
                        {formatDate(evt.event_date)}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Venue: {evt.venue || 'TBD'} • {evt.customer_name}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 py-3 text-center">
                No upcoming events in the calendar.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
