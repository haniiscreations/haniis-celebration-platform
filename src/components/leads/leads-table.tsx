'use client';

import * as React from 'react';
import Link from 'next/link';
import { formatDate, formatCurrency, formatGuestCount } from '@haniis/core';
import { CELEBRATION_TYPES } from '@haniis/config';
import {
  Search,
  Filter,
  Users,
  Calendar,
  Phone,
  MessageCircle,
  Clock,
  ArrowUpDown,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LeadItem {
  id: string;
  enquiry_id: string;
  customer_name: string;
  phone: string;
  email?: string;
  whatsapp?: string;
  event_type: string;
  event_date?: string;
  location?: string;
  guest_count?: number;
  budget_type?: string;
  budget_amount?: number;
  budget_min?: number;
  budget_max?: number;
  lead_status: string;
  assigned_staff?: string;
  follow_up_date?: string;
  created_at: string;
  requirements?: string;
  profiles?: {
    full_name: string;
  } | null;
}

interface LeadsTableProps {
  initialLeads: LeadItem[];
  staffList: { id: string; full_name: string }[];
}

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; border: string }> = {
  new: { label: 'New Lead', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  contacted: { label: 'Contacted', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  requirement_confirmed: { label: 'Req Confirmed', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  quote_preparing: { label: 'Quote Prep', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  quote_sent: { label: 'Quote Sent', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  negotiation: { label: 'Negotiation', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  advance_paid: { label: 'Advance Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  confirmed: { label: 'Confirmed', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  event_completed: { label: 'Completed', bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  closed: { label: 'Closed', bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' },
  cancelled: { label: 'Cancelled', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
};

export function LeadsTable({ initialLeads, staffList }: LeadsTableProps) {
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [occasionFilter, setOccasionFilter] = React.useState('all');
  const [staffFilter, setStaffFilter] = React.useState('all');

  const filteredLeads = React.useMemo(() => {
    return initialLeads.filter((lead) => {
      // Search text
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchesName = lead.customer_name?.toLowerCase().includes(q);
        const matchesPhone = lead.phone?.includes(q);
        const matchesEmail = lead.email?.toLowerCase().includes(q);
        const matchesId = lead.enquiry_id?.toLowerCase().includes(q);
        if (!matchesName && !matchesPhone && !matchesEmail && !matchesId) {
          return false;
        }
      }

      // Status filter
      if (statusFilter !== 'all' && lead.lead_status !== statusFilter) {
        return false;
      }

      // Occasion filter
      if (occasionFilter !== 'all' && lead.event_type !== occasionFilter) {
        return false;
      }

      // Staff filter
      if (staffFilter !== 'all') {
        if (staffFilter === 'unassigned' && lead.assigned_staff) return false;
        if (staffFilter !== 'unassigned' && lead.assigned_staff !== staffFilter) return false;
      }

      return true;
    });
  }, [initialLeads, search, statusFilter, occasionFilter, staffFilter]);

  return (
    <div className="space-y-4">
      {/* Search & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-subtle">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search by customer, phone, email, or HAN-ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20 transition-all"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
          >
            <option value="all">All Statuses</option>
            <option value="new">New Leads</option>
            <option value="contacted">Contacted</option>
            <option value="requirement_confirmed">Req Confirmed</option>
            <option value="quote_preparing">Quote Preparing</option>
            <option value="quote_sent">Quote Sent</option>
            <option value="negotiation">Negotiation</option>
            <option value="advance_paid">Advance Paid</option>
            <option value="confirmed">Confirmed</option>
            <option value="closed">Closed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {/* Occasion Filter */}
          <select
            value={occasionFilter}
            onChange={(e) => setOccasionFilter(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
          >
            <option value="all">All Celebrations</option>
            {CELEBRATION_TYPES.map((ct) => (
              <option key={ct.id} value={ct.id}>
                {ct.name}
              </option>
            ))}
          </select>

          {/* Staff Filter */}
          <select
            value={staffFilter}
            onChange={(e) => setStaffFilter(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
          >
            <option value="all">All Staff</option>
            <option value="unassigned">Unassigned</option>
            {staffList.map((s) => (
              <option key={s.id} value={s.id}>
                {s.full_name}
              </option>
            ))}
          </select>

          {(search || statusFilter !== 'all' || occasionFilter !== 'all' || staffFilter !== 'all') && (
            <button
              onClick={() => {
                setSearch('');
                setStatusFilter('all');
                setOccasionFilter('all');
                setStaffFilter('all');
              }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-2 py-1"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Leads Count Banner */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-500 font-medium">
        <span>Showing {filteredLeads.length} of {initialLeads.length} total leads</span>
      </div>

      {/* Main Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Enquiry ID</th>
                <th className="py-3 px-4">Customer Details</th>
                <th className="py-3 px-4">Occasion &amp; Date</th>
                <th className="py-3 px-4">Scale &amp; Location</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Assigned Staff</th>
                <th className="py-3 px-4">Follow-up</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => {
                const status = STATUS_CONFIG[lead.lead_status] ?? {
                  label: 'Lead',
                  bg: 'bg-blue-50',
                  text: 'text-blue-700',
                  border: 'border-blue-200',
                };

                return (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Enquiry ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="hover:text-haniis-600 hover:underline"
                      >
                        {lead.enquiry_id}
                      </Link>
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900">{lead.customer_name}</p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <span>{lead.phone}</span>
                        {lead.email && <span>• {lead.email}</span>}
                      </p>
                    </td>

                    {/* Occasion & Date */}
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 capitalize">
                        {lead.event_type.replace(/-/g, ' ')}
                      </p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        <span>
                          {lead.event_date ? formatDate(lead.event_date) : 'Flexible Date'}
                        </span>
                      </p>
                    </td>

                    {/* Scale & Location */}
                    <td className="py-3.5 px-4 text-[11px] text-slate-600">
                      <p className="font-medium text-slate-800">{lead.location || 'Hyderabad'}</p>
                      <p className="text-slate-500">
                        {lead.guest_count ? `~${formatGuestCount(lead.guest_count)} Guests` : 'Scale TBD'}
                      </p>
                    </td>

                    {/* Status Badge */}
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

                    {/* Assigned Staff */}
                    <td className="py-3.5 px-4 text-[11px]">
                      {lead.profiles?.full_name ? (
                        <span className="font-semibold text-slate-800">
                          {lead.profiles.full_name}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">Unassigned</span>
                      )}
                    </td>

                    {/* Follow up Date */}
                    <td className="py-3.5 px-4 text-[11px]">
                      {lead.follow_up_date ? (
                        <span className="font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          {formatDate(lead.follow_up_date)}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="inline-flex items-center gap-1 font-bold text-xs text-haniis-600 hover:text-haniis-700 hover:underline"
                      >
                        Open
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No leads found matching your search or active filters.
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
