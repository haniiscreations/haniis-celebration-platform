import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '@haniis/config';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Our Services — Complete Event Solutions in Hyderabad',
  description:
    'Haniis Creations offers complete celebration services: decoration, photography, entertainment, designer studio, makeup, event management and more for every celebration in Hyderabad.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FBF9F4] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#F5EFE4] py-12 sm:py-16 border-b border-[#E5DDCF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Services' }]} />
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#C8A25D] uppercase">
                End-To-End Celebration Craft
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3028] mb-4">
              Everything Under One Roof
            </h1>
            <p className="text-base sm:text-lg text-[#2E4E45] leading-relaxed">
              Seven specialized verticals and {SERVICES.length}+ curated celebration services — all coordinated seamlessly by one trusted team.
            </p>
          </div>
        </div>
      </section>

      {/* Categories & Service Items Grid */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {SERVICE_CATEGORIES.map((cat) => {
              const catServices = SERVICES.filter((s) => s.categoryId === cat.id);
              return (
                <div key={cat.id} className="scroll-mt-24" id={cat.id}>
                  {/* Category Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-[#E5DDCF]">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B3028] text-white text-2xl shadow-sm shrink-0"
                        aria-hidden="true"
                      >
                        {cat.icon}
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#0B3028] font-heading">
                          {cat.name}
                        </h2>
                        <p className="text-sm text-[#2E4E45]">{cat.description}</p>
                      </div>
                    </div>
                    <Link
                      href={`/services/${cat.id}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B3028] hover:text-[#134439] bg-white border border-[#E5DDCF] hover:border-[#C8A25D] px-4 py-2 rounded-xl transition-all shrink-0 self-start sm:self-auto shadow-subtle group"
                    >
                      <span>Explore {cat.name} Inclusions</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 text-[#C8A25D]" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Services Sub-Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {catServices.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${cat.id}`}
                        className="group flex flex-col justify-between rounded-xl border border-[#E5DDCF] bg-white p-5 hover:border-[#C8A25D] hover:shadow-elevated transition-all duration-200"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-sm font-bold text-[#0B3028] group-hover:text-[#134E43] transition-colors">
                              {service.name}
                            </h3>
                            <ArrowRight className="h-3.5 w-3.5 text-[#C8A25D] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" aria-hidden="true" />
                          </div>
                          <p className="text-xs text-[#2E4E45] leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-[#F5EFE4] flex items-center justify-between text-[11px] font-semibold text-[#0B3028]">
                          <span>Learn more</span>
                          <span className="text-[#5F7C73] font-normal">Included in packages</span>
                        </div>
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
