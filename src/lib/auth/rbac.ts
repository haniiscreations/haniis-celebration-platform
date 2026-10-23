import { AdminRole } from '@haniis/core';

export type AdminRoleType =
  | 'super_admin'
  | 'sales_manager'
  | 'event_manager'
  | 'accounts'
  | 'content_manager';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: AdminRoleType;
  phone?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type AdminModule =
  | 'dashboard'
  | 'leads'
  | 'quotations'
  | 'events'
  | 'activity'
  | 'settings'
  | 'content';

export const ROLE_PERMISSIONS: Record<AdminRoleType, AdminModule[]> = {
  super_admin: [
    'dashboard',
    'leads',
    'quotations',
    'events',
    'activity',
    'settings',
    'content',
  ],
  sales_manager: ['dashboard', 'leads', 'quotations', 'events'],
  event_manager: ['dashboard', 'events', 'leads'],
  accounts: ['dashboard', 'quotations', 'leads'],
  content_manager: ['dashboard', 'content'],
};

export const ROLE_LABELS: Record<AdminRoleType, string> = {
  super_admin: 'Super Admin',
  sales_manager: 'Sales Manager',
  event_manager: 'Event Manager',
  accounts: 'Accounts & Finance',
  content_manager: 'Content Manager',
};

export const ROLE_COLORS: Record<AdminRoleType, { bg: string; text: string; border: string }> = {
  super_admin: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    border: 'border-purple-200',
  },
  sales_manager: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
  },
  event_manager: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
  accounts: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
  },
  content_manager: {
    bg: 'bg-slate-50',
    text: 'text-slate-700',
    border: 'border-slate-200',
  },
};

/**
 * Check whether a specific role has access to an admin module.
 */
export function hasModuleAccess(role: AdminRoleType, module: AdminModule): boolean {
  const allowed = ROLE_PERMISSIONS[role];
  return allowed ? allowed.includes(module) : false;
}

/**
 * Check whether a user role can perform sensitive mutations (e.g. assigning staff, deleting records).
 */
export function canManageStaff(role: AdminRoleType): boolean {
  return role === 'super_admin' || role === 'sales_manager';
}

export function canManageQuotations(role: AdminRoleType): boolean {
  return role === 'super_admin' || role === 'sales_manager' || role === 'accounts';
}

export function canManageEvents(role: AdminRoleType): boolean {
  return role === 'super_admin' || role === 'event_manager' || role === 'sales_manager';
}
