'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Save,
  Loader2,
  CheckCircle2,
  Calendar,
  UserCheck,
  FileText,
  DollarSign,
  AlertCircle,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface StaffOption {
  id: string;
  full_name: string;
}

interface LeadActionsPanelProps {
  leadId: string;
  enquiryId: string;
  customerName: string;
  currentStatus: string;
  currentAssignedStaff?: string | null;
  currentFollowUpDate?: string | null;
  currentNotes?: string | null;
  currentQuoteAmount?: number | null;
  currentPaymentStatus?: string | null;
  staffList: StaffOption[];
}

const LEAD_STATUS_OPTIONS = [
  { value: 'new', label: 'New Lead' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'requirement_confirmed', label: 'Requirement Confirmed' },
  { value: 'quote_preparing', label: 'Quote Preparing' },
  { value: 'quote_sent', label: 'Quote Sent' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'advance_paid', label: 'Advance Paid' },
  { value: 'confirmed', label: 'Confirmed Booking' },
  { value: 'event_completed', label: 'Event Completed' },
  { value: 'closed', label: 'Closed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const PAYMENT_STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'partial', label: 'Partial Advance' },
  { value: 'paid', label: 'Fully Paid' },
  { value: 'refunded', label: 'Refunded' },
];

export function LeadActionsPanel({
  leadId,
  enquiryId,
  customerName,
  currentStatus,
  currentAssignedStaff,
  currentFollowUpDate,
  currentNotes,
  currentQuoteAmount,
  currentPaymentStatus,
  staffList,
}: LeadActionsPanelProps) {
  const router = useRouter();

  const [status, setStatus] = React.useState(currentStatus);
  const [assignedStaff, setAssignedStaff] = React.useState(currentAssignedStaff || '');
  const [followUpDate, setFollowUpDate] = React.useState(currentFollowUpDate || '');
  const [notes, setNotes] = React.useState(currentNotes || '');
  const [newNote, setNewNote] = React.useState('');
  const [quoteAmount, setQuoteAmount] = React.useState(
    currentQuoteAmount ? currentQuoteAmount.toString() : ''
  );
  const [paymentStatus, setPaymentStatus] = React.useState(currentPaymentStatus || 'pending');

  const [isSaving, setIsSaving] = React.useState(false);
  const [savedSuccess, setSavedSuccess] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);
    setErrorMessage(null);

    // Append new note if typed
    let finalNotes = notes;
    if (newNote.trim()) {
      const timestamp = new Date().toLocaleString('en-IN', {
        dateStyle: 'short',
        timeStyle: 'short',
      });
      const noteEntry = `[${timestamp}] ${newNote.trim()}`;
      finalNotes = finalNotes ? `${finalNotes}\n\n${noteEntry}` : noteEntry;
    }

    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_status: status,
          assigned_staff: assignedStaff || null,
          follow_up_date: followUpDate || null,
          notes: finalNotes,
          quote_amount: quoteAmount ? parseFloat(quoteAmount) : null,
          payment_status: paymentStatus,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to update lead');
      }

      setNotes(finalNotes);
      setNewNote('');
      setSavedSuccess(true);
      router.refresh();
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while saving.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-subtle space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">CRM Operations Panel</h3>
          <p className="text-xs text-slate-500 mt-0.5">Manage lead lifecycle, staff, and follow-ups</p>
        </div>

        <Link
          href={`/quotations/new?leadId=${leadId}&customerName=${encodeURIComponent(customerName)}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-haniis-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-haniis-700 shadow-sm transition-colors"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Prepare Quotation</span>
        </Link>
      </div>

      {savedSuccess && (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-800 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Lead changes saved successfully and logged to activity audit!</span>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-xs font-semibold text-red-800 animate-in fade-in">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        {/* Row 1: Status & Assigned Staff */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Lead Stage / Status *
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            >
              {LEAD_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Assigned Coordinator
            </label>
            <select
              value={assignedStaff}
              onChange={(e) => setAssignedStaff(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            >
              <option value="">Unassigned</option>
              {staffList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.full_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Follow-up Date & Quote Amount */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Follow-up Reminder Date
            </label>
            <input
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Agreed / Quoted Amount (₹)
            </label>
            <input
              type="number"
              min={0}
              step={1000}
              placeholder="e.g. 150000"
              value={quoteAmount}
              onChange={(e) => setQuoteAmount(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
            />
          </div>
        </div>

        {/* Row 3: Payment Status */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Payment Status
          </label>
          <select
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
          >
            {PAYMENT_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Notes History */}
        {notes && (
          <div className="space-y-1.5 pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Staff Notes History
            </label>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 whitespace-pre-wrap font-mono max-h-40 overflow-y-auto leading-relaxed">
              {notes}
            </div>
          </div>
        )}

        {/* Add Note Input */}
        <div className="space-y-1.5 pt-1">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
            Append New Note / Client Discussion
          </label>
          <textarea
            rows={2}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="e.g. Spoke to customer; wants stage decoration with pastel theme and candid photography. Scheduled meeting tomorrow."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSaving}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 font-semibold text-xs text-white shadow-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:opacity-60 transition-colors"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Lead Updates…
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          )}
        </button>
      </form>
    </div>
  );
}
