import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CELEBRATION_TYPES } from '@haniis/config';

/**
 * Celebration Categories Discovery — driven by @haniis/config data.
 * Shows celebration types using real curated photography with graceful fallback.
 * Styled in approved Jewel Noir Green (#0B3028) and Champagne Gold (#C8A25D).
 */
export function CelebrationCategoriesSection() {
  const featured = CELEBRATION_TYPES.slice(0, 9);

  return (
    <section
      aria-labelledby="celebrations-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#F5EFE4] border-t border-[#E5DDCF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#C8A25D] uppercase">
              What Are You Celebrating?
            </span>
            <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
          </div>
          <h2
            id="celebrations-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3028] mb-4 tracking-tight"
          >
            Every Occasion, Crafted Perfectly
          </h2>
          <p className="text-base sm:text-lg text-[#2E4E45] leading-relaxed">
            From intimate milestone moments to grand royal celebrations — Haniis brings your vision to life.
          </p>
        </div>

        {/* Grid with real photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((type) => (
            <Link
              key={type.id}
              href={`/celebrations/${type.id}`}
              className="group relative flex flex-col rounded-2xl border border-[#E5DDCF] bg-white overflow-hidden transition-all duration-300 hover:border-[#C8A25D] hover:shadow-elevated hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3028]"
              aria-label={`Plan a ${type.name} with Haniis Creations`}
            >
              {/* Real Photograph */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#F0E8D9]">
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
                <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[#0B3028]/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-[#F6F3EA] shadow-sm">
                  <span aria-hidden="true">{type.icon}</span>
                  <span>{type.name}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-[#0B3028] group-hover:text-[#134E43] transition-colors">
                      {type.name}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-[#C8A25D] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#2E4E45] leading-relaxed mb-4">
                    {type.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F5EFE4] flex items-center justify-between text-xs font-semibold text-[#0B3028]">
                  <span>Explore Celebration</span>
                  <span className="text-[11px] text-[#5F7C73] font-normal">Custom packages available</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-12 text-center">
          <Link
            href="/celebrations"
            className="inline-flex items-center gap-2 rounded-xl border border-[#C8A25D] bg-white hover:bg-[#FBF9F4] text-[#0B3028] px-6 py-3 text-sm font-semibold transition-all shadow-subtle hover:shadow group"
          >
            <span>View all {CELEBRATION_TYPES.length} celebration types</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-[#C8A25D]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
