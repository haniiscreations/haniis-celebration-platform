import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, Sparkle, CheckCircle2, MapPin, Calendar, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { COMPANY_INFO } from '@haniis/config';

export const metadata: Metadata = {
  title: 'Haniis Bridal Makeup & Beauty Studio — HD & Airbrush Artistry Hyderabad',
  description:
    'Bridal HD and Airbrush makeup, Sangeet and Reception glam, saree draping, and professional hair styling by Haniis Beauty Studio in Hyderabad.',
  alternates: { canonical: '/beauty-makeup' },
};

export default function BeautyMakeupPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-champagne-light/50 to-surface py-12 sm:py-16 border-b border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Beauty & Makeup Studio' }]} />

          <div className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
                Signature Bridal Artistry
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso tracking-tight">
                Haniis Beauty &amp; Makeup Studio
              </h1>
              <p className="text-base sm:text-lg text-espresso-muted leading-relaxed">
                Flawless HD &amp; Airbrush bridal looks, traditional muhurtham styling, saree draping elegance, and on-location celebration makeup services in Hyderabad.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Button variant="burgundy" size="lg" asChild>
                <Link href="/contact?service=makeup-beauty">
                  Inquire Makeup Availability
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-modal border-2 border-champagne bg-espresso">
                <Image
                  src="/images/services/makeup-beauty.jpg"
                  alt="Haniis Bridal Makeup & Artistry"
                  fill
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs font-bold text-champagne uppercase tracking-wider block">
                    Bridal HD Glamour
                  </span>
                  <p className="text-sm font-serif font-semibold text-ivory-light">
                    Natural skin texture, long-wear finish, and camera-ready elegance.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
                  Studio &amp; Venue Services
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-espresso">
                  Radiance Designed for Your Big Day
                </h2>
                <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">
                  Every bride deserves makeup that enhances her natural beauty without feeling cakey or artificial under 4K lenses. We use verified international cosmetic lines and individualized skin preparation.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { title: 'HD & Airbrush Bridal Makeup', desc: 'Weightless micro-pigment finish, sweat-resistant long wear for 12+ hours of ceremonies.' },
                  { title: 'Muhurtham & Traditional Styling', desc: 'South Indian gold-jewelry complimenting makeup, floral hair jada styling, and temple looks.' },
                  { title: 'Sangeet & Reception Glam', desc: 'Soft-smokey eyes, luminous highlighters, and contemporary Hollywood-wave hair styling.' },
                  { title: 'Bridal Saree & Lehenga Draping', desc: 'Box-pleat precision, silk saree pleat ironing, and secure pin styling for effortless movement.' },
                ].map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-ivory/50 border border-champagne/40 space-y-1">
                    <h3 className="text-sm font-bold text-espresso flex items-center gap-2">
                      <Sparkle className="h-4 w-4 text-burgundy" />
                      {item.title}
                    </h3>
                    <p className="text-xs text-espresso-muted pl-6">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button variant="burgundy" size="lg" asChild>
                  <Link href="/contact?service=makeup-beauty">
                    Check Date Availability
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/gallery">
                    View Real Brides Gallery
                  </Link>
                </Button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Booking Notice */}
      <section className="py-14 bg-surface-muted border-t border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-champagne/60 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-card">
            <div className="space-y-1">
              <span className="text-xs font-bold text-burgundy uppercase tracking-wider">
                Booking Information
              </span>
              <h3 className="text-xl font-serif font-bold text-espresso">
                Peak Auspicious Wedding Dates Book Early
              </h3>
              <p className="text-xs text-espresso-muted">
                Studio consultations at KPHB Colony or on-location bridal vanity setup across Hyderabad.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-3">
              <Button variant="burgundy" size="sm" asChild>
                <Link href="/contact?service=makeup-beauty">
                  Book Makeup Slot
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
