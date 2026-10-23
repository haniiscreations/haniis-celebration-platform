import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_CATEGORIES } from '@haniis/config';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Celebration Packages — Haniis Creations Hyderabad',
  description:
    'Pre-designed celebration packages or build your own. Haniis offers customizable wedding, birthday, corporate event packages across Hyderabad. Get a transparent quotation.',
  alternates: { canonical: '/packages' },
};

/**
 * Structural package tiers.
 * Actual packages with pricing are admin-managed in Supabase (packages table).
 * This page presents the framework — real package data will be fetched once CMS is live.
 */

interface PackageTier {
  name: string;
  tagline: string;
  ideal: string;
  highlights: string[];
  accentClass: string;
  isFeatured?: boolean;
}

const PACKAGE_TIERS: PackageTier[] = [
  {
    name: 'Essentials',
    tagline: 'The perfect start',
    ideal: 'Intimate celebrations up to 100 guests',
    highlights: [
      'Event coordination',
      'Basic stage or venue decoration',
      'Photography (4 hours)',
      'One entertainment service',
    ],
    accentClass: 'border-haniis-200 bg-haniis-50',
  },
  {
    name: 'Signature',
    tagline: 'Our most loved package',
    ideal: 'Weddings, receptions & milestone birthdays',
    highlights: [
      'Complete event management',
      'Premium decoration & floral',
      'Candid + traditional photography',
      'DJ / anchor / entertainment',
      'Bridal / party makeup',
      'Return gifts',
    ],
    accentClass: 'border-accent-300 bg-accent-50',
    isFeatured: true,
  },
  {
    name: 'Grand Celebration',
    tagline: 'All-inclusive premium experience',
    ideal: 'Grand weddings & large corporate events (200+ guests)',
    highlights: [
      'Dedicated event manager',
      'Full-venue premium decoration',
      'Complete photo + video coverage',
      'Premium entertainment lineup',
      'Bridal makeup & designer studio',
      'Invitations + return gifts',
      'Sound & lighting',
    ],
    accentClass: 'border-amber-300 bg-amber-50',
  },
];

export default function PackagesPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-surface-muted py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Packages' }]} />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Celebration Packages
            </h1>
            <p className="text-lg text-text-secondary">
              Pre-designed bundles for common celebrations — or build exactly what you need.
              Every package is fully customizable.
            </p>
          </div>
        </div>
      </section>

      {/* Package tiers */}
      <section
        aria-labelledby="packages-heading"
        className="py-12 sm:py-16 bg-surface"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="packages-heading" className="sr-only">Package options</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {PACKAGE_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border-2 p-7 ${tier.accentClass} transition-all hover:shadow-elevated`}
              >
                {tier.isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-600 px-3 py-1 text-xs font-semibold text-white">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-5">
                  <h3 className="text-2xl font-bold text-text-primary mb-1">{tier.name}</h3>
                  <p className="text-sm font-medium text-haniis-600 mb-2">{tier.tagline}</p>
                  <p className="text-xs text-text-muted border-t border-black/5 pt-3">
                    Ideal for: {tier.ideal}
                  </p>
                </div>

                <ul className="space-y-2.5 mb-7">
                  {tier.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-haniis-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-text-secondary">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2">
                  <Button
                    className="w-full"
                    variant={tier.isFeatured ? 'default' : 'outline'}
                    asChild
                  >
                    <Link href="/plan">
                      <Sparkles className="h-4 w-4" />
                      Enquire About This Package
                    </Link>
                  </Button>
                  <p className="text-center text-xs text-text-muted">
                    Pricing shared after requirements discussion
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Custom package CTA */}
          <div className="rounded-2xl border-2 border-dashed border-haniis-300 bg-haniis-50 p-8 sm:p-10">
            <div className="max-w-xl">
              <h2 className="text-xl font-bold text-text-primary mb-3">
                Don&apos;t see exactly what you need?
              </h2>
              <p className="text-sm text-text-secondary mb-5 leading-relaxed">
                Every celebration is unique. Use our Celebration Designer to pick exactly the services you need — our team will create a custom quotation tailored to your event.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild>
                  <Link href="/plan">
                    <Sparkles className="h-4 w-4" />
                    Build Your Own Package
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/contact">
                    Talk to Our Team
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's included callout */}
      <section
        aria-labelledby="included-heading"
        className="py-12 sm:py-16 bg-surface-muted border-t border-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="included-heading" className="text-xl font-bold text-text-primary mb-8">
            Services Available Across All Packages
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {SERVICE_CATEGORIES.map((sc) => (
              <Link
                key={sc.id}
                href={`/services/${sc.id}`}
                className="flex flex-col items-center rounded-xl border border-border bg-surface p-4 text-center hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
              >
                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform inline-block" aria-hidden="true">
                  {sc.icon}
                </span>
                <span className="text-xs font-medium text-text-secondary leading-tight">{sc.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
