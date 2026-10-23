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
            <div className="inline-flex items-center gap-2 rounded-full border border-champagne-dark/40 bg-champagne-light/70 px-3.5 py-1 text-xs font-bold text-burgundy tracking-wide uppercase">
              <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
              Our Story &amp; Purpose
            </div>

            <h2
              id="story-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso leading-tight tracking-tight"
            >
              More Than Celebrations,{' '}
              <span className="text-burgundy font-normal italic">
                A Meaningful Journey
              </span>
            </h2>

            <div className="space-y-4 text-base text-espresso-muted leading-relaxed">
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
              <div className="p-4 rounded-xl bg-ivory/50 border border-champagne/50 space-y-1">
                <Palette className="h-5 w-5 text-burgundy" />
                <h3 className="text-sm font-bold text-espresso">Bespoke Design</h3>
                <p className="text-xs text-espresso-muted">Customized decor and styling tailored to your family traditions.</p>
              </div>

              <div className="p-4 rounded-xl bg-ivory/50 border border-champagne/50 space-y-1">
                <ShieldCheck className="h-5 w-5 text-burgundy" />
                <h3 className="text-sm font-bold text-espresso">Transparent Service</h3>
                <p className="text-xs text-espresso-muted">Clear contracts, genuine consultations, and zero hidden markups.</p>
              </div>

              {FEATURE_FLAGS.ENABLE_FOUNDATION ? (
                <div className="p-4 rounded-xl bg-ivory/50 border border-champagne/50 space-y-1">
                  <HeartHandshake className="h-5 w-5 text-foundation-green" />
                  <h3 className="text-sm font-bold text-espresso">Community Purpose</h3>
                  <p className="text-xs text-espresso-muted">Skill development and women’s empowerment through Haniis Foundation.</p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-ivory/50 border border-champagne/50 space-y-1">
                  <Award className="h-5 w-5 text-burgundy" />
                  <h3 className="text-sm font-bold text-espresso">Excellence &amp; Trust</h3>
                  <p className="text-xs text-espresso-muted">End-to-end planning with verified vendors and flawless execution.</p>
                </div>
              )}
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <Button variant="burgundy" size="lg" asChild>
                <Link href="/about" aria-label="Know our complete story">
                  <span>Know Our Story</span>
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </Button>

              {FEATURE_FLAGS.ENABLE_FOUNDATION && (
                <Button variant="outline" size="lg" asChild>
                  <Link href="/foundation" aria-label="Explore Haniis Foundation">
                    <span>Discover Haniis Foundation</span>
                  </Link>
                </Button>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
