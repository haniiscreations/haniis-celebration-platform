import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Calendar, MapPin, Users, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import { formatDate } from '@haniis/core';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Events Execution & Schedule',
};

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; border: string }> = {
  upcoming: { label: 'Upcoming', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  in_progress: { label: 'In Execution', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  completed: { label: 'Completed', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
};

export default async function EventsPage() {
  const supabase = await createClient();

  const { data: eventsData } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true });

  const events = (eventsData as any[]) || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Events Execution &amp; Schedule
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage upcoming celebration execution, venue coordination, and on-ground event teams.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Event Name</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Event Date</th>
                <th className="py-3 px-4">Venue</th>
                <th className="py-3 px-4">Scale</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((evt) => {
                const status = STATUS_CONFIG[evt.status] ?? {
                  label: 'Event',
                  bg: 'bg-blue-50',
                  text: 'text-blue-700',
                  border: 'border-blue-200',
                };

                return (
                  <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <Link
                        href={`/events/${evt.id}`}
                        className="hover:text-haniis-600 hover:underline"
                      >
                        {evt.event_name}
                      </Link>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">{evt.customer_name}</p>
                      <p className="text-[11px] text-slate-500">{evt.customer_phone}</p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {formatDate(evt.event_date)}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {evt.venue || 'Venue TBD'}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {evt.guest_count ? `~${evt.guest_count} Guests` : '—'}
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

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/events/${evt.id}`}
                        className="inline-flex items-center gap-1 font-bold text-xs text-haniis-600 hover:text-haniis-700 hover:underline"
                      >
                        Manage
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {events.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No active events in the execution schedule. Confirmed leads transition here for event management.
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
