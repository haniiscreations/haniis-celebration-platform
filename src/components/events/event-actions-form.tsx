'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Save, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface EventActionsFormProps {
  eventId: string;
  currentStatus: string;
  currentVenue: string;
  currentNotes: string;
}

export function EventActionsForm({
  eventId,
  currentStatus,
  currentVenue,
  currentNotes,
}: EventActionsFormProps) {
  const router = useRouter();

  const [status, setStatus] = React.useState(currentStatus);
  const [venue, setVenue] = React.useState(currentVenue);
  const [notes, setNotes] = React.useState(currentNotes);

  const [isSaving, setIsSaving] = React.useState(false);
  const [savedSuccess, setSavedSuccess] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/events/${eventId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          venue: venue.trim() || undefined,
          notes: notes.trim() || undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to update event.');
      }

      setSavedSuccess(true);
      router.refresh();
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-4">
      <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
        Event Execution Controls
      </h3>

      {savedSuccess && (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Event details updated!</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-xs font-semibold text-red-800">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Event Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none"
          >
            <option value="upcoming">Upcoming</option>
            <option value="in_progress">In Execution</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Venue Name / Address
          </label>
          <input
            type="text"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="e.g. Fortune Park Vallabha, Banjara Hills"
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Internal Operations Notes
          </label>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Setup schedule, vendor arrival times, logistics notes..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 font-bold text-xs text-white shadow-sm hover:bg-slate-800 disabled:opacity-60 transition-colors"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Updating Event…
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Updates
            </>
          )}
        </button>
      </form>
    </div>
  );
}
