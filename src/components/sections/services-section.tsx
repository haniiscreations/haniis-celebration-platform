import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '@haniis/config';

/**
 * Services showcase — driven by @haniis/config SERVICE_CATEGORIES and SERVICES.
 * 
 * Features:
 * - Defined image area with Indian celebration imagery
 * - Clear hierarchy: Category Title, Description, Key Services tags, and Action Control
 * - Responsive grid with consistent vertical spacing and no horizontal overflow
 * - Jewel Noir Green (#0B3028) headings and controls on warm ivory (#FBF9F4) surface
 */
export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="py-16 sm:py-24 bg-[#FBF9F4] border-t border-[#E5DDCF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#C8A25D] uppercase">
              Everything Under One Roof
            </span>
            <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
          </div>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3028] mb-4 tracking-tight"
          >
            Our Celebration Services
          </h2>
          <p className="text-base sm:text-lg text-[#2E4E45] leading-relaxed">
            From stage architecture and royal decor to couture styling and candid cinematography — curated under one trusted roof.
          </p>
        </div>

        {/* Responsive Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICE_CATEGORIES.map((category) => {
            const inclusions = SERVICES.filter((s) => s.categoryId === category.id);

            return (
              <div
                key={category.id}
                className="group flex flex-col rounded-2xl border border-[#E5DDCF] bg-white overflow-hidden shadow-subtle hover:shadow-elevated hover:border-[#C8A25D] transition-all duration-300"
              >
                {/* 1. Defined Image Area */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#F0E8D9]">
                  <Image
                    src={category.image || `/images/services/${category.id}.jpg`}
                    alt={`${category.name} services by Haniis Creations`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"
                    aria-hidden="true"
                  />
                  {/* Floating Category Badge */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[#0B3028]/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-[#F6F3EA] shadow-sm">
                    <span aria-hidden="true">{category.icon}</span>
                    <span>{category.name}</span>
                  </div>
                </div>

                {/* 2. Structured Content Body */}
                <div className="flex flex-col flex-1 p-6">
                  {/* Category Title */}
                  <h3 className="text-xl font-bold font-heading text-[#0B3028] group-hover:text-[#134E43] transition-colors mb-2.5">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#2E4E45] leading-relaxed mb-4 flex-1">
                    {category.description}
                  </p>

                  {/* Inclusions Feature Tags */}
                  {inclusions.length > 0 && (
                    <div className="mb-5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5F7C73] mb-2">
                        Key Inclusions
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {inclusions.slice(0, 3).map((item) => (
                          <span
                            key={item.id}
                            className="inline-block text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F5EFE4] text-[#0B3028] border border-[#E5DDCF]"
                          >
                            {item.name}
                          </span>
                        ))}
                        {inclusions.length > 3 && (
                          <span className="inline-block text-[11px] font-medium px-2 py-1 rounded-md bg-transparent text-[#5F7C73]">
                            +{inclusions.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* 3. Clearly Styled Action Control */}
                  <div className="pt-4 border-t border-[#E5DDCF] flex items-center justify-between gap-3 mt-auto">
                    <Link
                      href={`/services/${category.id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-4 py-2 text-xs font-semibold transition-all shadow-sm group/btn"
                      aria-label={`View ${category.name} service inclusions`}
                    >
                      <span>View Service Inclusions</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <span className="text-xs text-[#5F7C73] font-medium">
                      {inclusions.length} services
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA to Complete Catalogue */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-[#C8A25D] bg-[#F5EFE4] hover:bg-[#F0E8D9] text-[#0B3028] px-7 py-3.5 text-sm font-semibold transition-all shadow-sm hover:shadow group"
          >
            <span>Explore Complete Services Directory</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-[#C8A25D]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
