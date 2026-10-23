import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '@haniis/config';

/**
 * Services showcase — driven by @haniis/config SERVICE_CATEGORIES.
 * Features real curated photography for every service vertical.
 */
export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
            Everything Under One Roof
          </p>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4"
          >
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
            From conceptualization to execution — every service you need for a flawless celebration.
          </p>
        </div>

        {/* Service grid with real photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((category) => {
            return (
              <Link
                key={category.id}
                href={`/services/${category.id}`}
                className="group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:border-haniis-300 hover:shadow-elevated hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500"
                aria-label={`Explore ${category.name} services`}
              >
                {/* Real Photography Header */}
                <div className="relative h-48 w-full overflow-hidden bg-haniis-100">
                  <Image
                    src={category.image || `/images/services/${category.id}.jpg`}
                    alt={`${category.name} services by Haniis Creations`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
                    aria-hidden="true"
                  />
                  {/* Floating functional badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-lg bg-surface/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-text-primary shadow-sm">
                    <span aria-hidden="true">{category.icon}</span>
                    <span>{category.name}</span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-6">
                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-4">
                    {category.description}
                  </p>

                  {/* Explore link */}
                  <div className="flex items-center justify-between pt-3 border-t border-border-muted text-sm font-semibold text-haniis-600 group-hover:text-haniis-700 transition-colors">
                    <span>View Service Inclusions</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>


        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-haniis-200 bg-haniis-50 px-6 py-3 text-sm font-semibold text-haniis-700 transition-all hover:bg-haniis-100 hover:border-haniis-300 group"
          >
            View Complete Service Catalogue
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
