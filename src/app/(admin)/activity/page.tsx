import * as React from 'react';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { History, UserCheck, Activity, Clock } from 'lucide-react';
import { formatDate } from '@haniis/core';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Activity Log & System Audit',
};

const ACTION_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  LEAD_UPDATED: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  QUOTATION_CREATED: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  EVENT_UPDATED: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  STAFF_ASSIGNED: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
};

export default async function ActivityLogPage() {
  const supabase = await createClient();

  const { data: logsData } = await supabase
    .from('admin_activity_log')
    .select(`
      id,
      action,
      entity_type,
      entity_id,
      details,
      ip_address,
      created_at,
      profiles:user_id (
        full_name,
        email,
        role
      )
    `)
    .order('created_at', { ascending: false })
    .limit(100);

  const logs = (logsData as any[]) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <History className="h-6 w-6 text-haniis-600" />
          <span>Operational Activity Log &amp; Audit Trail</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Chronological timeline of lead stage transitions, quotation creations, and staff actions.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Entity</th>
                <th className="py-3 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {logs.map((log) => {
                const actionBadge =
                  ACTION_COLORS[log.action] || {
                    bg: 'bg-slate-50',
                    text: 'text-slate-700',
                    border: 'border-slate-200',
                  };

                return (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString('en-IN', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900">
                        {log.profiles?.full_name || 'System User'}
                      </p>
                      <p className="text-[10px] text-slate-500">{log.profiles?.email || '—'}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={cn(
                          'inline-block rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold border',
                          actionBadge.bg,
                          actionBadge.text,
                          actionBadge.border
                        )}
                      >
                        {log.action}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 uppercase font-bold text-[10px] text-slate-600">
                      {log.entity_type}
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[11px] text-slate-700">
                      {log.details ? (
                        <div className="max-w-md truncate">
                          {JSON.stringify(log.details)}
                        </div>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                );
              })}

              {logs.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    No activity recorded yet. Operational updates and CRM actions will be recorded here.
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
