import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, HeartHandshake, ShieldCheck, Palette, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FEATURE_FLAGS } from '@haniis/config';

export function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-surface via-ivory/30 to-surface border-b border-champagne/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Visual Duo */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image: Mandap Decor */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-modal border-2 border-champagne">
                <Image
                  src="/images/showcase/wedding-mandap.jpg"
                  alt="Haniis Creations bespoke celebration craft"
                  fill
                  sizes="(max-width: 1024px) 90vw, 450px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-bold text-champagne uppercase tracking-wider block">
                    Our Craftsmanship
                  </span>
                  <p className="text-sm font-serif font-semibold text-ivory-light">
                    Every detail thoughtfully arranged, every moment honored.
                  </p>
                </div>
              </div>

              {/* Overlapping Secondary Card: Boutique Couture */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 w-44 sm:w-56 aspect-square rounded-xl overflow-hidden shadow-modal border-2 border-champagne bg-white hidden sm:block">
                <Image
                  src="/images/showcase/bridal-couture.jpg"
                  alt="Haniis Designer Studio couture detail"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 text-white">
                  <span className="text-[10px] font-bold text-champagne block">
                    Haniis Designer Studio
                  </span>
                  <span className="text-xs font-semibold text-ivory">
                    Bespoke Couture
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A25D]/60 bg-[#F5EFE4] px-3.5 py-1 text-xs font-bold text-[#0B3028] tracking-wide uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A25D]" />
              Our Story &amp; Purpose
            </div>

            <h2
              id="story-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B3028] leading-tight tracking-tight"
            >
              More Than Celebrations,{' '}
              <span className="text-[#C8A25D] font-normal italic">
                A Meaningful Journey
              </span>
            </h2>

            <div className="space-y-4 text-base text-[#2E4E45] leading-relaxed">
              <p>
                At Haniis Creations, we believe a celebration is never just an event — it is a milestone of family love, cultural heritage, and shared joy. Headquartered in KPHB Colony, Hyderabad, we bring end-to-end artistry to weddings, milestone birthdays, and corporate galas.
              </p>
              <p>
                From stage architecture and live entertainment to our in-house designer studio and bridal makeup artistry, our celebration team coordinates every dimension under one trusted roof so you can be fully present with your loved ones.
              </p>
              {FEATURE_FLAGS.ENABLE_FOUNDATION ? (
                <p>
                  Beyond celebrations, our purpose extends directly into the community through the <strong>Haniis Foundation</strong>, where we support vocational skills, women&apos;s empowerment in tailoring and beauty, and grassroots development.
                </p>
              ) : (
                <p>
                  Our commitment is uncompromising excellence: attentive event coordination, bespoke craftsmanship, and meticulous attention to detail that transforms your celebration vision into an unforgettable memory.
                </p>
              )}
            </div>

            {/* Core Values Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#E5DDCF] space-y-1 shadow-subtle">
                <Palette className="h-5 w-5 text-[#0B3028]" />
                <h3 className="text-sm font-bold text-[#0B3028]">Bespoke Design</h3>
                <p className="text-xs text-[#2E4E45]">Customized decor and styling tailored to your family traditions.</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E5DDCF] space-y-1 shadow-subtle">
                <ShieldCheck className="h-5 w-5 text-[#0B3028]" />
                <h3 className="text-sm font-bold text-[#0B3028]">Transparent Service</h3>
                <p className="text-xs text-[#2E4E45]">Clear contracts, genuine consultations, and zero hidden markups.</p>
              </div>

              {FEATURE_FLAGS.ENABLE_FOUNDATION ? (
                <div className="p-4 rounded-xl bg-white border border-[#E5DDCF] space-y-1 shadow-subtle">
                  <HeartHandshake className="h-5 w-5 text-[#0B3028]" />
                  <h3 className="text-sm font-bold text-[#0B3028]">Community Purpose</h3>
                  <p className="text-xs text-[#2E4E45]">Skill development and women’s empowerment through Haniis Foundation.</p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-white border border-[#E5DDCF] space-y-1 shadow-subtle">
                  <Award className="h-5 w-5 text-[#0B3028]" />
                  <h3 className="text-sm font-bold text-[#0B3028]">Proven Excellence</h3>
                  <p className="text-xs text-[#2E4E45]">Hyderabad&apos;s premier celebration partner with 100% verified execution.</p>
                </div>
              )}
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-6 py-3 text-sm font-semibold transition-all shadow-sm"
                aria-label="Know our complete story"
              >
                <span>Know Our Story</span>
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>

              {FEATURE_FLAGS.ENABLE_FOUNDATION && (
                <Link
                  href="/foundation"
                  className="inline-flex items-center rounded-xl border border-[#E5DDCF] hover:border-[#C8A25D] bg-white text-[#0B3028] px-6 py-3 text-sm font-semibold transition-all"
                  aria-label="Explore Haniis Foundation"
                >
                  <span>Discover Haniis Foundation</span>
                </Link>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
