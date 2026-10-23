import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, Scissors, CheckCircle2, MapPin, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { COMPANY_INFO } from '@haniis/config';

export const metadata: Metadata = {
  title: 'Haniis Boutique & Designer Studio — Bridal Couture Hyderabad',
  description:
    'Custom bridal lehengas, groom sherwanis, maggam embroidery, and couture tailoring at Haniis Designer Studio, KPHB Colony, Hyderabad.',
  alternates: { canonical: '/boutique' },
};

export default function BoutiquePage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-champagne-light/50 to-surface py-12 sm:py-16 border-b border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Boutique & Designer Studio' }]} />

          <div className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
                In-House Couture Studio
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso tracking-tight">
                Haniis Boutique &amp; Designer Studio
              </h1>
              <p className="text-base sm:text-lg text-espresso-muted leading-relaxed">
                Handcrafted bridal lehengas, royal sherwanis, bespoke blouse cuts, and intricate maggam embroidery created with artisanal precision in Hyderabad.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Button variant="burgundy" size="lg" asChild>
                <Link href="/contact?service=designer-studio">
                  Book Fitting Consultation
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
                  src="/images/services/designer-studio.jpg"
                  alt="Haniis Designer Studio Bridal Craft"
                  fill
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs font-bold text-champagne uppercase tracking-wider block">
                    Bespoke Tailoring
                  </span>
                  <p className="text-sm font-serif font-semibold text-ivory-light">
                    Every seam, embroidery stitch, and border tailored to your celebration.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
                  Couture Offerings
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-espresso">
                  Handcrafted for Your Special Occasion
                </h2>
                <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">
                  We don’t stock mass-manufactured garments. At Haniis Designer Studio, our master cut-masters and zardozi artisans craft individual outfits reflecting your personal silhouette, preferred fabrics, and color themes.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { title: 'Bridal Lehengas & Half Sarees', desc: 'Raw silk, pure velvet, and organza ensembles with zardozi, kundan, and thread embroidery.' },
                  { title: 'Groom Sherwanis & Kurtas', desc: 'Royal cuts, custom hand-embroidered collars, and perfectly fitted stoles and turbans.' },
                  { title: 'Bespoke Maggam Work Blouses', desc: 'Custom bridal necklines, elbow sleeves, and intricate stone-and-bead patterns.' },
                  { title: 'Trousseau & Family Coordination', desc: 'Harmonized family palettes for Sangeet, Mehendi, Wedding, and Reception.' },
                ].map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-ivory/50 border border-champagne/40 space-y-1">
                    <h3 className="text-sm font-bold text-espresso flex items-center gap-2">
                      <Scissors className="h-4 w-4 text-burgundy" />
                      {item.title}
                    </h3>
                    <p className="text-xs text-espresso-muted pl-6">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button variant="burgundy" size="lg" asChild>
                  <Link href="/contact?service=designer-studio">
                    Schedule Studio Visit
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/gallery?category=boutique">
                    View Studio Portfolio
                  </Link>
                </Button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Studio Location & Consultation */}
      <section className="py-14 bg-surface-muted border-t border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-champagne/60 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-card">
            <div className="space-y-1">
              <span className="text-xs font-bold text-burgundy uppercase tracking-wider">
                Visit Our Studio
              </span>
              <h3 className="text-xl font-serif font-bold text-espresso">
                {COMPANY_INFO.address.formatted}
              </h3>
              <p className="text-xs text-espresso-muted">
                Prior appointments recommended for bespoke bridal consultations and fittings.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-3">
              <Button variant="burgundy" size="sm" asChild>
                <Link href="/contact?service=designer-studio">
                  Request Fitting Slot
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
