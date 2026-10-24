import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PACKAGES } from '@haniis/config';

export function PopularPackagesSection() {
  return (
    <section
      aria-labelledby="packages-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FBF9F4] border-t border-[#E5DDCF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#C8A25D] uppercase">
              Curated Celebration Bundles
            </span>
            <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
          </div>
          <h2
            id="packages-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3028] mb-4 tracking-tight"
          >
            Celebration Packages
          </h2>
          <p className="text-base sm:text-lg text-[#25382E] leading-relaxed">
            Curated celebration bundles designed for transparent planning. Select a package to prefill your planner, or build your own custom blueprint.
          </p>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {PACKAGES.map((pkg) => {
            const isFeatured = pkg.isFeatured;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? 'border-[#C8A25D] bg-[#FDFBF6] shadow-elevated md:-translate-y-2 ring-1 ring-[#C8A25D]/30'
                    : 'border-[#E5DDCF] bg-[#FDFBF6] shadow-subtle hover:border-[#C8A25D] hover:shadow-card'
                }`}
              >
                {/* Popular badge */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3028] px-3.5 py-1 text-xs font-semibold text-[#F6F3EA] shadow-sm">
                      <Sparkles className="h-3 w-3 text-[#C8A25D]" aria-hidden="true" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <span className="inline-block text-xs font-semibold text-[#C8A25D] uppercase tracking-wider mb-1">
                      {pkg.positioning}
                    </span>
                    <h3 className="text-2xl font-bold font-serif text-[#0B3028]">
                      {pkg.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="pb-5 mb-5 border-b border-[#E5DDCF]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-medium text-[#5F7C73] uppercase tracking-wider">Starting at</span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#0B3028] font-serif">
                        {pkg.priceFormatted}
                      </span>
                    </div>
                    <p className="text-xs text-[#5F7C73] mt-1">
                      *Starting price based on base guest scale; final quote customized to venue &amp; requirements.
                    </p>
                  </div>

                  <p className="text-sm text-[#25382E] leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Inclusions using CSS checkmarks (no icon library) */}
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B3028] mb-3">
                      Package Inclusions:
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-sm text-[#25382E]">
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-[#0B3028]/10 text-[#0B3028] font-bold text-xs shrink-0 mt-0.5"
                          >
                            ✓
                          </span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5DDCF]/60">
                  <Link
                    href={`/plan-your-celebration?package=${pkg.id}`}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-sm font-semibold transition-all ${
                      isFeatured
                        ? 'bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] shadow-sm'
                        : 'bg-[#F6F3EA] hover:bg-[#0B3028] text-[#0B3028] hover:text-[#F6F3EA] border border-[#C8A25D]/40'
                    }`}
                  >
                    <span>{pkg.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4th Option — Build My Own Package */}
        <div className="rounded-2xl border border-dashed border-[#C8A25D] bg-[#F6F3EA] p-8 sm:p-10 text-center max-w-4xl mx-auto shadow-subtle">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-[#0B3028] text-[#C8A25D] mb-4">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold font-serif text-[#0B3028] mb-2">
            Build My Own Package
          </h3>
          <p className="text-sm sm:text-base text-[#25382E] mb-6 max-w-xl mx-auto leading-relaxed">
            Need a custom combination? Pick the exact services, décor styles, and scale you envision. Our celebration planner generates an instant customized blueprint and itemized quotation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/plan-your-celebration"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-8 py-3.5 text-sm font-semibold transition-all shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-[#C8A25D]" />
              <span>Build My Own Package</span>
            </Link>
            <Link
              href="/packages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#FDFBF6] text-[#0B3028] border border-[#E5DDCF] px-6 py-3.5 text-sm font-semibold transition-all"
            >
              <span>Compare All Packages</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
