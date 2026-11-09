'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { LoginSchema } from '@haniis/core';
import { Sparkles, Lock, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') || '/dashboard';

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validate with LoginSchema from @haniis/core
    const validation = LoginSchema.safeParse({ email, password });
    if (!validation.success) {
      setErrorMessage(validation.error.errors[0]?.message || 'Invalid email or password format');
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(error.message || 'Invalid login credentials');
        setIsLoading(false);
        return;
      }

      if (data.user) {
        // Successful login: redirect
        router.push(redirectTo);
        router.refresh();
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred during sign in');
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-haniis-500 to-haniis-700 text-white shadow-lg mb-4">
          <Sparkles className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Haniis Operations Portal
        </h1>
        <p className="text-xs text-slate-400 mt-1.5">
          Internal administrative access for staff &amp; event managers
        </p>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-950/50 p-3.5 text-xs text-red-200 animate-in fade-in"
        >
          <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{errorMessage}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="admin-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Staff Email Address
          </label>
          <div className="relative">
            <Mail
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="staff@bookthecelebrations.com"
              className="h-11 w-full rounded-lg border border-slate-700 bg-slate-800/80 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20 transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-password"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Password
          </label>
          <div className="relative">
            <Lock
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="admin-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-11 w-full rounded-lg border border-slate-700 bg-slate-800/80 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-haniis-500 focus:outline-none focus:ring-2 focus:ring-haniis-500/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-haniis-600 to-haniis-500 font-semibold text-sm text-white shadow-md hover:from-haniis-700 hover:to-haniis-600 focus:outline-none focus:ring-2 focus:ring-haniis-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Authenticating…
            </>
          ) : (
            'Sign In to Dashboard'
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-800/80 text-center">
        <p className="text-[11px] text-slate-400">
          Haniis Creations Pvt. Ltd. • Secure Operational Environment
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      {/* Ambient background glow */}
      <div
        className="absolute h-96 w-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #dc6b2e 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <React.Suspense
        fallback={
          <div className="text-center text-slate-400 text-xs">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-haniis-500" />
            Loading portal…
          </div>
        }
      >
        <LoginForm />
      </React.Suspense>
    </div>
  );
}
