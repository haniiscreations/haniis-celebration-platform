import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, Scissors, Sparkle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BoutiqueBeautySection() {
  return (
    <section
      aria-labelledby="boutique-beauty-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#F5EFE4] border-b border-[#E5DDCF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A25D]/50 bg-white px-3.5 py-1 text-xs font-bold text-[#0B3028] tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#C8A25D]" />
            Specialized In-House Studios
          </div>
          <h2
            id="boutique-beauty-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B3028] tracking-tight"
          >
            Boutique Couture &amp; Beauty Artistry
          </h2>
          <p className="text-base text-[#2E4E45] leading-relaxed">
            From handcrafted bridal lehengas to flawless HD &amp; Airbrush makeup, experience personalized styling crafted at our Hyderabad studio.
          </p>
        </div>

        {/* Studio Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          
          {/* Card 1: Haniis Boutique & Designer Studio */}
          <div className="rounded-2xl border border-[#E5DDCF] bg-white shadow-subtle overflow-hidden flex flex-col justify-between group hover:shadow-elevated hover:border-[#C8A25D] transition-all">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#0B3028]">
              <Image
                src="/images/services/designer-studio.jpg"
                alt="Haniis Designer Studio bridal couture"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4 z-10">
                <span className="rounded-full bg-[#0B3028] text-[#F6F3EA] px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
                  Designer Studio
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C8A25D] uppercase tracking-wider">
                  <Scissors className="h-4 w-4 text-[#C8A25D]" />
                  Custom Stitching &amp; Hand Embroidery
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#0B3028]">
                  Haniis Boutique &amp; Couture
                </h3>
                <p className="text-sm text-[#2E4E45] leading-relaxed">
                  Bespoke bridal lehengas, groom sherwanis, half-saree styling, festive anarkalis, and maggam embroidery created with precision at our KPHB Colony studio. Tailored to your measurements and celebrations.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  {['Bridal Lehengas', 'Maggam Work', 'Groom Sherwanis', 'Custom Blouse Cuts', 'Fabric Sourcing'].map((tag) => (
                    <span key={tag} className="rounded-md bg-[#FBF9F4] px-2.5 py-1 text-[#0B3028] font-medium border border-[#E5DDCF]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5DDCF] flex flex-wrap items-center gap-3">
                <Link
                  href="/boutique"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-4 py-2 text-sm font-semibold transition-all shadow-sm"
                >
                  <span>Explore Boutique</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
                <Link
                  href="/contact?service=designer-studio"
                  className="inline-flex items-center rounded-xl border border-[#E5DDCF] hover:border-[#C8A25D] bg-white text-[#0B3028] px-4 py-2 text-sm font-semibold transition-all"
                >
                  Book Studio Fitting
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Haniis Beauty & Makeup Studio */}
          <div className="rounded-2xl border border-[#E5DDCF] bg-white shadow-subtle overflow-hidden flex flex-col justify-between group hover:shadow-elevated hover:border-[#C8A25D] transition-all">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#0B3028]">
              <Image
                src="/images/services/makeup-beauty.jpg"
                alt="Haniis Bridal Makeup & Beauty Artistry"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4 z-10">
                <span className="rounded-full bg-[#C8A25D] text-[#0B3028] px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
                  Beauty Studio
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C8A25D] uppercase tracking-wider">
                  <Sparkle className="h-4 w-4 text-[#C8A25D]" />
                  HD &amp; Airbrush Bridal Artistry
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#0B3028]">
                  Haniis Makeup &amp; Beauty
                </h3>
                <p className="text-sm text-[#2E4E45] leading-relaxed">
                  Premium bridal makeup, skin-finish airbrush artistry, engagement glam, family makeover packages, and intricate saree draping. On-location venue service and private studio consultations available.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  {['HD Bridal Makeup', 'Airbrush Artistry', 'Engagement Glam', 'Saree Draping', 'Hair Styling'].map((tag) => (
                    <span key={tag} className="rounded-md bg-[#FBF9F4] px-2.5 py-1 text-[#0B3028] font-medium border border-[#E5DDCF]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5DDCF] flex flex-wrap items-center gap-3">
                <Link
                  href="/beauty-makeup"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-4 py-2 text-sm font-semibold transition-all shadow-sm"
                >
                  <span>Explore Beauty &amp; Makeup</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
                <Link
                  href="/contact?service=makeup-beauty"
                  className="inline-flex items-center rounded-xl border border-[#E5DDCF] hover:border-[#C8A25D] bg-white text-[#0B3028] px-4 py-2 text-sm font-semibold transition-all"
                >
                  Inquire Makeup Dates
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
