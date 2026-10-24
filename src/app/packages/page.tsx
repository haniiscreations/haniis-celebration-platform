import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PACKAGES } from '@haniis/config';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Celebration Packages — Haniis Creations Hyderabad',
  description:
    'Explore curated celebration packages starting from ₹75,000. Essential, Celebration, and Premium Complete packages or build your custom package in Hyderabad.',
  alternates: { canonical: '/packages' },
};

const COMPARISON_FEATURES = [
  { name: 'Event Planning & Coordination', essential: 'Basic', celebration: 'Dedicated Coordinator', premium: 'Full Event Management Team' },
  { name: 'Venue Assistance & Logistics', essential: '✓', celebration: '✓', premium: '✓ (Premium Venues)' },
  { name: 'Stage & Venue Décor', essential: 'Simple Setup', celebration: 'Curated Theme Décor', premium: 'Premium Architectural Décor & Floral' },
  { name: 'Catering Experience', essential: 'Standard Catering', celebration: 'Customized Menu', premium: 'Premium Multi-Cuisine Feast' },
  { name: 'Photography & Media', essential: 'Basic Photography', celebration: 'Photo + Videography', premium: 'Cinematic Video + Candid Photography' },
  { name: 'Entertainment & Games', essential: '—', celebration: 'Games & DJ Setup', premium: 'Celebrity Artists & Live Bands' },
  { name: 'Designer Studio Outfits', essential: '—', celebration: '—', premium: 'Custom-Designed Outfits' },
  { name: 'Bridal Makeup & Styling', essential: '—', celebration: '—', premium: 'Bridal Makeup & Hair Styling' },
  { name: 'On-Site Coordination Staff', essential: '1 Coordinator', celebration: 'Dedicated Field Team', premium: 'Full Production Leadership' },
];

const FAQS = [
  {
    q: 'Are package prices final and guaranteed?',
    a: 'The listed prices are transparent starting estimates based on standard guest tiers. Because each venue has unique logistics, licensing, and spacing requirements, our team confirms the exact final quote during your personalized consultation.',
  },
  {
    q: 'Can I add or remove services from a pre-made package?',
    a: 'Yes, absolutely! When you click any package, all included services are loaded into our interactive celebration planner where you can freely add, remove, or swap services to fit your vision.',
  },
  {
    q: 'How does the "Build My Own Package" option work?',
    a: 'If your celebration has bespoke needs or does not fit our standard tiers, you can start from a blank canvas in our Celebration Designer. You select every service individually and receive an instant custom Celebration Blueprint.',
  },
  {
    q: 'Which geographic areas do you cover?',
    a: 'We actively provide on-ground celebration planning and execution throughout Hyderabad, Secunderabad, and across Telangana and Andhra Pradesh.',
  },
];

export default function PackagesPage() {
  return (
    <div className="bg-[#FBF9F4] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#F6F3EA] py-14 sm:py-20 border-b border-[#E5DDCF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Packages' }]} />
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-[#C8A25D]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#C8A25D] uppercase">
                Curated Bundles &amp; Bespoke Solutions
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3028] mb-4">
              Celebration Packages
            </h1>
            <p className="text-base sm:text-lg text-[#25382E] leading-relaxed">
              Transparent packages built from our core services across Hyderabad and Telangana. Choose an all-inclusive bundle or tailor every detail to match your exact milestone.
            </p>
          </div>
        </div>
      </section>

      {/* Package Cards Section */}
      <section
        aria-labelledby="packages-overview-heading"
        className="py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="packages-overview-heading" className="sr-only">
            Haniis Celebration Package Options
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {PACKAGES.map((pkg) => {
              const isFeatured = pkg.isFeatured;

              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-2xl border p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                    isFeatured
                      ? 'border-[#C8A25D] bg-[#FDFBF6] shadow-elevated md:-translate-y-2 ring-1 ring-[#C8A25D]/40'
                      : 'border-[#E5DDCF] bg-[#FDFBF6] shadow-subtle hover:border-[#C8A25D] hover:shadow-card'
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3028] px-4 py-1 text-xs font-semibold text-[#F6F3EA] shadow-sm">
                        <Sparkles className="h-3.5 w-3.5 text-[#C8A25D]" aria-hidden="true" />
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

                    {/* Pricing */}
                    <div className="pb-5 mb-5 border-b border-[#E5DDCF]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xs font-medium text-[#5F7C73] uppercase tracking-wider">Starting at</span>
                        <span className="text-3xl sm:text-4xl font-extrabold text-[#0B3028] font-serif">
                          {pkg.priceFormatted}
                        </span>
                      </div>
                      <p className="text-xs text-[#5F7C73] mt-1">
                        *Starting estimate; scalable by guest count and custom styling.
                      </p>
                    </div>

                    <p className="text-sm text-[#25382E] leading-relaxed mb-6">
                      {pkg.description}
                    </p>

                    {/* Inclusions */}
                    <div className="mb-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0B3028] mb-3">
                        What’s Included:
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
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 px-4 text-sm font-semibold transition-all ${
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

          {/* 4th Option Banner */}
          <div className="rounded-2xl border-2 border-dashed border-[#C8A25D] bg-[#F6F3EA] p-8 sm:p-12 mb-16 shadow-subtle">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0B3028] px-3.5 py-1 text-xs font-semibold text-[#F6F3EA] mb-4">
                <Sparkles className="h-3.5 w-3.5 text-[#C8A25D]" aria-hidden="true" />
                <span>Custom Celebration</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B3028] mb-3">
                Build My Own Package
              </h2>
              <p className="text-sm sm:text-base text-[#25382E] leading-relaxed mb-6">
                Have specific traditions, unusual guest sizes, or custom décor ideas? Use our interactive Celebration Designer to select only the services you require. We will construct a bespoke Celebration Blueprint and itemized estimate.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/plan-your-celebration"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-8 py-3.5 text-sm font-semibold transition-all shadow-sm"
                >
                  <Sparkles className="h-4 w-4 text-[#C8A25D]" />
                  <span>Build My Own Package</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#FDFBF6] text-[#0B3028] border border-[#E5DDCF] px-6 py-3.5 text-sm font-semibold transition-all"
                >
                  <span>Talk with an Event Specialist</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Package Comparison Matrix */}
          <div className="rounded-2xl border border-[#E5DDCF] bg-[#FDFBF6] p-6 sm:p-10 mb-16 shadow-subtle">
            <div className="mb-8">
              <h3 className="text-2xl font-bold font-serif text-[#0B3028] mb-2">
                Package Comparison Matrix
              </h3>
              <p className="text-sm text-[#25382E]">
                Compare key components across our three tiers to choose the optimal foundation for your event.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E5DDCF] bg-[#F6F3EA]/70">
                    <th className="py-3.5 px-4 font-bold text-[#0B3028] text-xs uppercase tracking-wider">Feature / Inclusion</th>
                    <th className="py-3.5 px-4 font-bold text-[#0B3028] text-xs uppercase tracking-wider">Essential (₹75k)</th>
                    <th className="py-3.5 px-4 font-bold text-[#0B3028] text-xs uppercase tracking-wider">Celebration (₹1.5L)</th>
                    <th className="py-3.5 px-4 font-bold text-[#0B3028] text-xs uppercase tracking-wider">Premium Complete (₹3.5L)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DDCF]/60">
                  {COMPARISON_FEATURES.map((row) => (
                    <tr key={row.name} className="hover:bg-[#F6F3EA]/40 transition-colors">
                      <td className="py-3 px-4 font-medium text-[#0B3028]">{row.name}</td>
                      <td className="py-3 px-4 text-[#25382E]">{row.essential}</td>
                      <td className="py-3 px-4 text-[#25382E] font-medium">{row.celebration}</td>
                      <td className="py-3 px-4 text-[#0B3028] font-bold">{row.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Transparent Pricing Policy & FAQ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-[#E5DDCF] bg-[#FDFBF6] p-6 shadow-subtle"
              >
                <h4 className="text-base font-bold text-[#0B3028] mb-2 font-serif">
                  {faq.q}
                </h4>
                <p className="text-sm text-[#25382E] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
