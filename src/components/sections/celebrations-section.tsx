import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CELEBRATION_TYPES } from '@haniis/config';

/**
 * Celebration Categories — driven by @haniis/config data.
 * Shows celebration types using real curated photography with graceful fallback.
 */
export function CelebrationCategoriesSection() {
  const featured = CELEBRATION_TYPES.slice(0, 9);

  return (
    <section
      aria-labelledby="celebrations-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface-muted"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
            What Are You Celebrating?
          </p>
          <h2
            id="celebrations-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4"
          >
            Every Occasion, Crafted Perfectly
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
            From intimate milestone moments to grand celebrations — Haniis brings your vision to life.
          </p>
        </div>

        {/* Grid with real photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featured.map((type) => (
            <Link
              key={type.id}
              href={`/celebrations/${type.id}`}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:border-haniis-300 hover:shadow-elevated hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500"
              aria-label={`Plan a ${type.name} with Haniis Creations`}
            >
              {/* Real Photograph */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-haniis-100">
                <Image
                  src={type.image || `/images/celebrations/${type.id}.jpg`}
                  alt={`${type.name} celebration arrangements by Haniis Creations`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
                  aria-hidden="true"
                />
                {/* Functional icon badge */}
                <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-surface/90 backdrop-blur-sm text-sm shadow-sm" aria-hidden="true">
                  {type.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-base font-bold text-text-primary group-hover:text-haniis-700 transition-colors">
                      {type.name}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-border group-hover:text-haniis-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {type.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border-muted flex items-center justify-between text-xs font-semibold text-haniis-600">
                  <span>Explore Celebration</span>
                  <span className="text-[11px] text-text-muted font-normal">Custom packages available</span>
                </div>
              </div>
            </Link>
          ))}
        </div>


        {/* View all link */}
        <div className="mt-8 text-center">
          <Link
            href="/celebrations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-haniis-600 hover:text-haniis-700 transition-colors group"
          >
            View all {CELEBRATION_TYPES.length} celebration types
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
