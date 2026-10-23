import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '@haniis/config';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Our Services — Complete Event Solutions in Hyderabad',
  description:
    'Haniis Creations offers complete event services: decoration, photography, entertainment, designer studio, makeup, event management and more for every celebration in Hyderabad.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <div>
      <section className="bg-surface-muted py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Services' }]} />
          <div className="mt-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Everything Under One Roof
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              Seven categories, {SERVICES.length}+ services — all coordinated by one trusted team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {SERVICE_CATEGORIES.map((cat, idx) => {
              const catServices = SERVICES.filter((s) => s.categoryId === cat.id);
              return (
                <div key={cat.id} className="scroll-mt-20" id={cat.id}>
                  {/* Category header */}
                  <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                        style={{ background: `hsl(${20 + idx * 22}, 75%, 92%)` }}
                        aria-hidden="true"
                      >
                        {cat.icon}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-text-primary">{cat.name}</h2>
                        <p className="text-sm text-text-secondary">{cat.description}</p>
                      </div>
                    </div>
                    <Link
                      href={`/services/${cat.id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-haniis-600 hover:text-haniis-700 shrink-0 group"
                    >
                      View all
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Services grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {catServices.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${cat.id}`}
                        className="rounded-xl border border-border bg-surface p-4 hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
                      >
                        <p className="text-sm font-semibold text-text-primary group-hover:text-haniis-700 transition-colors mb-1">
                          {service.name}
                        </p>
                        <p className="text-xs text-text-muted leading-snug">
                          {service.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
