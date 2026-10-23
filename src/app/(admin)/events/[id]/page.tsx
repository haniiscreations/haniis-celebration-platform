import * as React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { ArrowLeft, Calendar, MapPin, Users, Phone, CheckCircle2, Clock } from 'lucide-react';
import { formatDate } from '@haniis/core';
import { cn } from '@/lib/utils';
import { EventActionsForm } from '@/components/events/event-actions-form';

export const metadata: Metadata = {
  title: 'Event Details & Execution',
};

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; border: string }> = {
  upcoming: { label: 'Upcoming', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  in_progress: { label: 'In Execution', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  completed: { label: 'Completed', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
};

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: eventData, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !eventData) {
    notFound();
  }

  // Fetch assigned team
  const { data: teamData } = await supabase
    .from('event_team')
    .select(`
      id,
      role,
      notes,
      profiles (
        full_name,
        email,
        phone
      )
    `)
    .eq('event_id', id);

  const event = eventData as any;
  const team = (teamData as any[]) || [];
  const status = STATUS_CONFIG[event.status] ?? {
    label: 'Upcoming',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Events Schedule
        </Link>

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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Event Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
            <h1 className="text-xl font-extrabold text-slate-900">{event.event_name}</h1>

            <div className="grid grid-cols-2 gap-4 text-xs pt-2 border-t border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Customer</span>
                <p className="font-bold text-slate-900 mt-0.5">{event.customer_name}</p>
                <p className="text-slate-500">{event.customer_phone}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Date</span>
                <p className="font-bold text-slate-900 mt-0.5">{formatDate(event.event_date)}</p>
                {event.event_end_date && (
                  <p className="text-slate-500">to {formatDate(event.event_end_date)}</p>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Venue</span>
                <p className="font-bold text-slate-900 mt-0.5">{event.venue || 'Venue TBD'}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">Guest Count</span>
                <p className="font-bold text-slate-900 mt-0.5">
                  {event.guest_count ? `~${event.guest_count} Guests` : 'Not specified'}
                </p>
              </div>
            </div>
          </div>

          {/* Assigned Team */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              On-Ground Event Team ({team.length})
            </h2>

            {team.length > 0 ? (
              <div className="space-y-2">
                {team.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{member.profiles?.full_name}</p>
                      <p className="text-slate-500">{member.profiles?.phone}</p>
                    </div>
                    <span className="font-semibold text-slate-700 bg-white px-2.5 py-1 rounded border border-slate-200">
                      {member.role || 'Coordinator'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic py-2">
                No staff members currently assigned to this event team.
              </p>
            )}
          </div>
        </div>

        {/* Right 1 Col: Event Action Controls */}
        <div>
          <EventActionsForm
            eventId={event.id}
            currentStatus={event.status}
            currentVenue={event.venue || ''}
            currentNotes={event.notes || ''}
          />
        </div>
      </div>
    </div>
  );
}
