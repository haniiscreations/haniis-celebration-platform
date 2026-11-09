import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { AdminShell } from '@/components/admin/layout/admin-shell';
import { UserProfile } from '@/lib/auth/rbac';

export const metadata: Metadata = {
  title: 'Haniis Admin Portal',
  robots: {
    index: false,
    follow: false,
  },
};


export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch user profile from public.profiles
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const userProfile: UserProfile = profile || {
    id: user.id,
    email: user.email || 'staff@bookthecelebrations.com',
    full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Staff User',
    role: (user.user_metadata?.role as any) || 'sales_manager',
    is_active: true,
    created_at: user.created_at,
    updated_at: user.created_at,
  };

  return <AdminShell user={userProfile}>{children}</AdminShell>;
}
