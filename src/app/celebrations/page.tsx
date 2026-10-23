import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CELEBRATION_TYPES } from '@haniis/config';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'All Celebrations — Plan Any Occasion with Haniis',
  description:
    'Haniis Creations plans every type of celebration — weddings, birthdays, engagements, corporate events, baby showers and more across Hyderabad, Telangana and Andhra Pradesh.',
  alternates: { canonical: '/celebrations' },
};

export default function CelebrationsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-surface-muted py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Celebrations' }]} />
          <div className="mt-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Every Celebration, Crafted Perfectly
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              From intimate family gatherings to grand weddings — Haniis creates unforgettable experiences for every occasion.
            </p>
          </div>
        </div>
      </section>

      {/* Celebrations grid */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CELEBRATION_TYPES.map((ct) => (
              <Link
                key={ct.id}
                href={`/celebrations/${ct.id}`}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-6 hover:border-haniis-300 hover:shadow-elevated transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500"
              >
                <span className="text-4xl shrink-0 group-hover:scale-110 transition-transform inline-block" aria-hidden="true">
                  {ct.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-bold text-text-primary group-hover:text-haniis-700 transition-colors mb-1">
                    {ct.name}
                  </h2>
                  <p className="text-sm text-text-secondary leading-snug mb-3">
                    {ct.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-haniis-600 group-hover:gap-2 transition-all">
                    Plan this celebration
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
