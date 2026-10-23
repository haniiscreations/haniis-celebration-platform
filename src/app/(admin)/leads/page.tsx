import * as React from 'react';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { LeadsTable } from '@/components/leads/leads-table';
import { Users, Plus } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Leads & CRM Pipeline',
};

export default async function LeadsPage() {
  const supabase = await createClient();

  // Fetch leads with assigned staff details
  const { data: leadsData, error: leadsError } = await supabase
    .from('enquiries')
    .select(`
      id,
      enquiry_id,
      customer_name,
      phone,
      email,
      whatsapp,
      event_type,
      event_date,
      location,
      guest_count,
      budget_type,
      budget_amount,
      budget_min,
      budget_max,
      lead_status,
      assigned_staff,
      follow_up_date,
      created_at,
      requirements,
      profiles:assigned_staff (
        full_name
      )
    `)
    .order('created_at', { ascending: false });

  // Fetch active staff list for filter dropdown
  const { data: staffList } = await supabase
    .from('profiles')
    .select('id, full_name')
    .eq('is_active', true)
    .order('full_name', { ascending: true });

  const rawLeads = (leadsData as any[]) || [];
  const initialLeads = rawLeads.map((item) => ({
    ...item,
    profiles: Array.isArray(item.profiles) ? item.profiles[0] : item.profiles,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Customer Leads &amp; CRM Pipeline
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track customer enquiries, update lead stages, assign staff coordinators, and manage follow-ups.
          </p>
        </div>
      </div>

      {/* Table & Filter Component */}
      <LeadsTable
        initialLeads={initialLeads}
        staffList={staffList || []}
      />
    </div>
  );
}
