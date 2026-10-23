import { Handshake, Store } from 'lucide-react';

/**
 * Vendor/Partner section.
 * Highlights the ecosystem of professional partners Haniis works with.
 * Vendor marketplace is a future feature — this section sets the expectation.
 */

const VENDOR_CATEGORIES = [
  { icon: '🎨', label: 'Decorators' },
  { icon: '📸', label: 'Photographers' },
  { icon: '🍽️', label: 'Caterers' },
  { icon: '💄', label: 'Makeup Artists' },
  { icon: '🎵', label: 'DJs & Bands' },
  { icon: '🎤', label: 'Anchors' },
  { icon: '🎁', label: 'Gift Suppliers' },
  { icon: '🎂', label: 'Cake Vendors' },
];

export function PartnersSection() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface-muted"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          {/* Left — text content */}
          <div className="flex-1 max-w-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-haniis-100 text-haniis-700 mb-5">
              <Handshake className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
              Our Ecosystem
            </p>
            <h2
              id="partners-heading"
              className="text-3xl sm:text-4xl font-bold text-text-primary mb-5"
            >
              A Network of Verified Professionals
            </h2>
            <p className="text-base text-text-secondary leading-relaxed mb-6">
              Behind every Haniis celebration is a carefully curated network of professional vendors —
              decorators, caterers, photographers, entertainers and more. Each partner is verified for
              quality, reliability and service standards.
            </p>
            <p className="text-base text-text-secondary leading-relaxed mb-8">
              Whether you need a specific vendor or prefer an all-inclusive Haniis package, we ensure
              every professional working on your celebration meets our standards.
            </p>

            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
              <Store className="h-5 w-5 text-haniis-600 shrink-0" aria-hidden="true" />
              <p className="text-sm text-text-secondary">
                <span className="font-semibold text-text-primary">Vendor Marketplace coming soon</span>
                {' '}— Browse and book verified professionals directly.
              </p>
            </div>
          </div>

          {/* Right — vendor category grid */}
          <div className="flex-1 w-full max-w-md">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
              {VENDOR_CATEGORIES.map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface p-4 text-center hover:border-haniis-200 hover:bg-haniis-50 transition-all duration-200"
                >
                  <span className="text-2xl mb-2" aria-hidden="true">{icon}</span>
                  <span className="text-xs font-medium text-text-secondary">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
