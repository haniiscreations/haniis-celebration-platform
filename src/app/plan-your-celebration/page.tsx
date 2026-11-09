import * as React from 'react';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { CelebrationDesigner } from '@/components/designer/celebration-designer';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Plan Your Celebration — Celebration Designer | Haniis Creations',
  description:
    'Design and plan your dream celebration in Hyderabad. Multi-step interactive planner for weddings, birthdays, corporate events and private parties. Get an instant customized Celebration Blueprint.',
  alternates: { canonical: '/plan' },
  robots: {
    index: false,
    follow: true,
  },
};

export default function PlanYourCelebrationPage() {
  return (
    <div className="min-h-screen bg-surface-muted py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-6">
          <div>
            <Breadcrumb items={[{ label: 'Plan My Celebration' }]} />
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy text-champagne shadow-sm shrink-0">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                  Plan Your Celebration
                </h1>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Configure your occasion, scope, and style — get an instant customized Celebration Blueprint.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Designer Wizard wrapped in Suspense for useSearchParams */}
        <React.Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-3">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-burgundy/20 border-t-burgundy" />
                <p className="text-xs text-text-muted">Loading Celebration Designer…</p>
              </div>
            </div>
          }
        >
          <CelebrationDesigner />
        </React.Suspense>
      </div>
    </div>
  );
}
