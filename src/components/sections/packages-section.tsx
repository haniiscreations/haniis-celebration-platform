import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Popular Packages section.
 * Packages are admin-managed in the CMS (Supabase) — this section shows
 * placeholder cards with a strong CTA to enquire. No fake packages are
 * presented as real Haniis offerings.
 */

interface PackagePlaceholder {
  label: string;
  description: string;
  ideal: string;
  accent: string;
}

const PACKAGE_PLACEHOLDERS: PackagePlaceholder[] = [
  {
    label: 'Essentials',
    description: 'Core services to make your celebration complete — decoration, photography, and event coordination.',
    ideal: 'Intimate gatherings & budget-conscious celebrations',
    accent: 'bg-haniis-50 border-haniis-200',
  },
  {
    label: 'Signature',
    description: 'Our most popular offering — a curated combination of decoration, entertainment, photography, and more.',
    ideal: 'Weddings, engagements & milestone birthdays',
    accent: 'bg-accent-50 border-accent-200',
  },
  {
    label: 'Grand Celebration',
    description: 'All-inclusive premium experience with our complete service catalogue tailored to your vision.',
    ideal: 'Grand weddings & large-scale corporate events',
    accent: 'bg-amber-50 border-amber-200',
  },
];

export function PopularPackagesSection() {
  return (
    <section
      aria-labelledby="packages-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface-muted"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
            Curated for You
          </p>
          <h2
            id="packages-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4"
          >
            Popular Packages
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
            Pre-designed celebration bundles — or build your own. Every package is customizable to your exact requirements.
          </p>
        </div>

        {/* Package cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-10">
          {PACKAGE_PLACEHOLDERS.map((pkg, index) => (
            <div
              key={pkg.label}
              className={`relative rounded-2xl border-2 p-6 lg:p-8 ${pkg.accent} transition-all duration-300 hover:shadow-elevated hover:-translate-y-1`}
            >
              {/* Popular badge on middle card */}
              {index === 1 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-haniis-600 px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex flex-col h-full">
                <h3 className="text-xl font-bold text-text-primary mb-3">
                  {pkg.label}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">
                  {pkg.description}
                </p>
                <p className="text-xs font-medium text-text-muted mb-5 border-t border-black/5 pt-4">
                  Ideal for: {pkg.ideal}
                </p>
                <Button
                  variant={index === 1 ? 'default' : 'outline'}
                  className="w-full"
                  asChild
                >
                  <Link href={`/packages`}>
                    View Package
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom package CTA */}
        <div className="rounded-2xl border-2 border-dashed border-haniis-300 bg-haniis-50 p-8 text-center">
          <h3 className="text-lg font-bold text-text-primary mb-2">
            Build Your Own Package
          </h3>
          <p className="text-sm text-text-secondary mb-5 max-w-md mx-auto">
            Choose exactly the services you need. Our team will create a bespoke quotation for your celebration.
          </p>
          <Button asChild>
            <Link href="/plan">
              <Sparkles className="h-4 w-4" />
              Start Planning
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
