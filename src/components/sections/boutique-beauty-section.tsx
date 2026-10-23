import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, Scissors, Sparkle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BoutiqueBeautySection() {
  return (
    <section
      aria-labelledby="boutique-beauty-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface-muted border-b border-champagne/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-champagne-dark/40 bg-white/80 px-3.5 py-1 text-xs font-bold text-burgundy tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
            Specialized In-House Studios
          </div>
          <h2
            id="boutique-beauty-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso tracking-tight"
          >
            Boutique Couture &amp; Beauty Artistry
          </h2>
          <p className="text-base text-espresso-muted leading-relaxed">
            From handcrafted bridal lehengas to flawless HD &amp; Airbrush makeup, experience personalized styling crafted at our Hyderabad studio.
          </p>
        </div>

        {/* Studio Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          
          {/* Card 1: Haniis Boutique & Designer Studio */}
          <div className="rounded-2xl border border-champagne/60 bg-white shadow-card overflow-hidden flex flex-col justify-between group hover:shadow-modal transition-all">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-espresso">
              <Image
                src="/images/services/designer-studio.jpg"
                alt="Haniis Designer Studio bridal couture"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
              <div className="absolute top-4 left-4 z-10">
                <span className="rounded-full bg-burgundy text-white px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
                  Designer Studio
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-burgundy uppercase tracking-wider">
                  <Scissors className="h-4 w-4 text-champagne-dark" />
                  Custom Stitching &amp; Hand Embroidery
                </div>
                <h3 className="text-2xl font-serif font-bold text-espresso">
                  Haniis Boutique &amp; Couture
                </h3>
                <p className="text-sm text-espresso-muted leading-relaxed">
                  Bespoke bridal lehengas, groom sherwanis, half-saree styling, festive anarkalis, and maggam embroidery created with precision at our KPHB Colony studio. Tailored to your measurements and celebrations.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  {['Bridal Lehengas', 'Maggam Work', 'Groom Sherwanis', 'Custom Blouse Cuts', 'Fabric Sourcing'].map((tag) => (
                    <span key={tag} className="rounded-md bg-ivory px-2.5 py-1 text-espresso font-medium border border-champagne/40">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3">
                <Button variant="burgundy" size="sm" asChild>
                  <Link href="/boutique">
                    <span>Explore Boutique</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/contact?service=designer-studio">
                    Book Studio Fitting
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Card 2: Haniis Beauty & Makeup Studio */}
          <div className="rounded-2xl border border-champagne/60 bg-white shadow-card overflow-hidden flex flex-col justify-between group hover:shadow-modal transition-all">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-espresso">
              <Image
                src="/images/services/makeup-beauty.jpg"
                alt="Haniis Bridal Makeup & Beauty Artistry"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
              <div className="absolute top-4 left-4 z-10">
                <span className="rounded-full bg-champagne-dark text-espresso px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
                  Beauty Studio
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-burgundy uppercase tracking-wider">
                  <Sparkle className="h-4 w-4 text-champagne-dark" />
                  HD &amp; Airbrush Bridal Artistry
                </div>
                <h3 className="text-2xl font-serif font-bold text-espresso">
                  Haniis Makeup &amp; Beauty
                </h3>
                <p className="text-sm text-espresso-muted leading-relaxed">
                  Premium bridal makeup, skin-finish airbrush artistry, engagement glam, family makeover packages, and intricate saree draping. On-location venue service and private studio consultations available.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  {['HD Bridal Makeup', 'Airbrush Artistry', 'Engagement Glam', 'Saree Draping', 'Hair Styling'].map((tag) => (
                    <span key={tag} className="rounded-md bg-ivory px-2.5 py-1 text-espresso font-medium border border-champagne/40">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3">
                <Button variant="burgundy" size="sm" asChild>
                  <Link href="/beauty-makeup">
                    <span>Explore Beauty &amp; Makeup</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/contact?service=makeup-beauty">
                    Inquire Makeup Dates
                  </Link>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
