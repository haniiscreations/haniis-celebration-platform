'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';

/**
 * Single Full-Screen Photographic Hero Section for Haniis Celebration.
 * 
 * Content hierarchy:
 * 1. Small brand label: "HANIIS CELEBRATION"
 * 2. Main headline: "Every Celebration\nHas a Story."
 * 3. Supporting statement: "We bring every detail together, so you can be present for the moments that matter."
 * 4. Primary action: "Plan My Celebration" -> /plan-your-celebration
 * 5. Secondary action: "Explore Celebrations" -> /celebrations
 * 
 * All introductory elements sit on the left side (approx 40-48% width) directly on top of the hero image.
 * The navigation header and hero share the exact same continuous visual canvas.
 */
export function HeroSection() {
  return (
    <section
      aria-label="Haniis Celebration Introduction"
      className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#0c1a14]"
    >
      {/* ─── 1. One Continuous Cinematic Photographic Canvas ─── */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/hero/hero-celebration.jpg"
          alt="Indian celebration venue and wedding mandap with floral artistry by Haniis Celebration"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right md:object-center transform scale-100 will-change-transform"
        />

        {/* 
          Restrained, organic gradient blending across the photograph:
          - Deep subtle dark-green / midnight tone on the left (x=0 to 48%) for high contrast with ivory typography
          - Smooth feather to transparent across the center & right so the lighted mandap shines through
          - Subtle top gradient to ensure transparent header navigation remains readable
        */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0a1812]/95 via-[#0a1812]/80 md:via-[#0a1812]/55 to-transparent z-[1]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0a1812]/90 via-transparent to-[#0a1812]/50 z-[1]"
          aria-hidden="true"
        />
      </div>

      {/* ─── 2. Complete Introduction Sits Over the Image (Left 40–48% Width) ─── */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 flex items-center min-h-[100dvh]">
        <div className="w-full lg:w-[48%] xl:w-[46%] max-w-2xl text-left space-y-6 sm:space-y-7">
          
          {/* 1. Small Brand Label */}
          <div className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5C384]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] sm:tracking-[0.25em] text-[#E5C384] uppercase font-sans drop-shadow-sm">
              HANIIS CELEBRATION
            </span>
          </div>

          {/* 2. Main Headline (Dominant element with deliberate line break) */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif font-bold text-white leading-[1.1] sm:leading-[1.12] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            Every Celebration
            <span className="block mt-1 sm:mt-2 text-white">
              Has a Story.
            </span>
          </h1>

          {/* 3. Supporting Statement (Concise, readable, ivory tone) */}
          <p className="text-base sm:text-lg md:text-xl text-[#F5F2EB]/90 leading-relaxed font-normal max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
            We bring every detail together, so you can be present for the moments that matter.
          </p>

          {/* 4 & 5. Primary and Secondary Action Buttons (Clearly separated) */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            {/* Primary Action */}
            <Link
              href="/plan-your-celebration"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8A25D] hover:bg-[#D4AF6B] active:bg-[#B8924D] text-[#1A1208] px-7 py-3.5 sm:py-4 text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C384] text-center"
              aria-label="Plan My Celebration with Haniis"
            >
              <Sparkles className="h-4 w-4 text-[#1A1208]" aria-hidden="true" />
              <span>Plan My Celebration</span>
            </Link>

            {/* Secondary Action */}
            <Link
              href="/celebrations"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 hover:border-white text-white hover:text-white bg-white/5 hover:bg-white/15 backdrop-blur-sm px-6 py-3.5 sm:py-4 text-sm sm:text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white text-center"
              aria-label="Explore Celebrations by Haniis"
            >
              <span>Explore Celebrations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
