'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CELEBRATION_TYPES } from '@haniis/config';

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
  const featuredCelebrations = CELEBRATION_TYPES.slice(0, 6);

  return (
    <section
      aria-label="Haniis Celebration Introduction"
      className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#351820]"
    >
      {/* ─── 1. Continuous Burgundy Background ─── */}
      <div className="absolute inset-0 z-0 bg-[#351820]" aria-hidden="true" />

      {/* ─── 2. Subtle 3D Celebration Showcase ─── */}
      <div className="hero-3d-stage" aria-hidden="true">
        <div className="hero-3d-orbit">
          {featuredCelebrations.map((celebration, index) => (
            <div
              key={celebration.id}
              className="hero-3d-card"
              style={{
                transform: `rotateY(${index * (360 / featuredCelebrations.length)}deg) translateZ(var(--hero-carousel-radius))`,
              }}
            >
              <Image
                src={celebration.image}
                alt=""
                fill
                sizes="(max-width: 640px) 108px, (max-width: 1024px) 140px, 192px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#351820]/75 via-transparent to-white/10" />
            </div>
          ))}
        </div>
        <div className="hero-3d-glow" />
      </div>

      {/* ─── 3. Complete Introduction Sits Over the Hero (Left 40–48% Width) ─── */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-24 pb-8 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 flex items-stretch min-h-[100svh] sm:items-center sm:min-h-[100dvh]">
        <div className="w-full lg:w-[48%] xl:w-[46%] max-w-2xl text-left flex flex-col justify-between sm:block">
          <div className="space-y-5 sm:space-y-7">
            {/* 1. Small Brand Label */}
            <div className="inline-flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E9D1A7]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] sm:tracking-[0.25em] text-[#E9D1A7] uppercase font-sans drop-shadow-sm">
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
          </div>

          {/* 4 & 5. Primary and Secondary Action Buttons (Clearly separated) */}
          <div className="pt-6 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            {/* Primary Action */}
            <Link
              href="/plan-your-celebration"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E9D1A7] hover:bg-[#F7EFE1] active:bg-[#C6A66B] text-[#351820] px-7 py-3.5 sm:py-4 text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D1A7] text-center"
              aria-label="Plan My Celebration with Haniis"
            >
              <Sparkles className="h-4 w-4 text-[#351820]" aria-hidden="true" />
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
