'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FEATURE_FLAGS } from '@haniis/config';

export interface CelebrationCategoryItem {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
  accent: string;
  number: string;
}

const HERO_CATEGORIES: CelebrationCategoryItem[] = [
  {
    id: 'weddings',
    name: 'Weddings',
    shortName: 'Weddings',
    tagline: 'Sacred Rituals & Timeless Grandeur',
    description: 'Mandap architecture, floral mastery, royal hospitality and moments captured forever.',
    image: '/images/celebrations/wedding.jpg',
    href: '/celebrations/wedding',
    accent: '#713744',
    number: '01',
  },
  {
    id: 'birthdays',
    name: 'Birthdays & Milestones',
    shortName: 'Birthdays',
    tagline: 'Joyous Themes & Unforgettable Milestones',
    description: 'Bespoke stage styling, immersive themes, entertainment and jubilant family memories.',
    image: '/images/celebrations/birthday.jpg',
    href: '/celebrations/birthday',
    accent: '#C6A66B',
    number: '02',
  },
  {
    id: 'engagements',
    name: 'Engagements',
    shortName: 'Engagements',
    tagline: 'Ring Ceremonies & Romantic Splendor',
    description: 'Elegant stage backdrops, intimate floral accents, ring ceremonies and celebration dinners.',
    image: '/images/celebrations/engagement.jpg',
    href: '/celebrations/engagement',
    accent: '#A65F70',
    number: '03',
  },
  {
    id: 'festivals',
    name: 'Cultural Celebrations',
    shortName: 'Cultural',
    tagline: 'Heritage Splendor & Community Festivities',
    description: 'Traditional aesthetics, temple-style decor, festive lights and soulful cultural gatherings.',
    image: '/images/celebrations/festival.jpg',
    href: '/celebrations/festival',
    accent: '#713744',
    number: '04',
  },
  {
    id: 'corporate',
    name: 'Corporate Events',
    shortName: 'Corporate',
    tagline: 'Executive Galas & Brand Celebrations',
    description: 'High-impact annual conventions, milestone galas, stage tech and flawless hospitality.',
    image: '/images/celebrations/corporate-event.jpg',
    href: '/celebrations/corporate-event',
    accent: '#2B1B1D',
    number: '05',
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isHovered, setIsHovered] = React.useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = HERO_CATEGORIES.length;
  const activeCategory: CelebrationCategoryItem = (HERO_CATEGORIES[activeIndex] ?? HERO_CATEGORIES[0])!;

  // Auto-play timer (5 seconds) with pause on hover/focus/interaction
  React.useEffect(() => {
    if (!isPlaying || isHovered || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, shouldReduceMotion, total]);

  const handleNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrev();
    }
  };

  /**
   * Polar coordinates for the semi-circular arc anchored on the right:
   * Center at cx = 460, cy = 290, radius R = 260
   * Arc spans from -75 deg to +75 deg relative to 180 deg (facing inward to the left)
   */
  const getCoordinates = (index: number) => {
    const cx = 440;
    const cy = 280;
    const radius = 250;
    // Map relative index offset (-2 to +3) to angle on the visible semi-circle
    const offset = (index - activeIndex + total) % total;
    // Angles in radians from -65 deg (-1.13 rad) to +65 deg (+1.13 rad)
    const angleStep = (Math.PI * 0.72) / (total - 1);
    const angle = -Math.PI * 0.36 + offset * angleStep;

    // x moves leftward from center (cos(angle) > 0 means leftwards offset into screen)
    const x = cx - radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    return { x, y, angle };
  };

  return (
    <section
      aria-label="Celebration Navigator"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className="relative overflow-hidden bg-gradient-to-b from-champagne-light/60 via-ivory/40 to-surface border-b border-champagne/40 focus:outline-none"
    >
      {/* Editorial subtle background ambience */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #713744 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Warm Champagne ambient glow */}
      <div
        className="absolute -top-32 right-1/4 w-[500px] h-[500px] rounded-full bg-champagne/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-burgundy-rose/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-[660px] lg:min-h-[740px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          
          {/* ─── LEFT CONTENT AREA (Cols 1-6) ─── */}
          <div className="lg:col-span-6 z-10 space-y-6 sm:space-y-7">
            {/* Brand Identifier */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-champagne-dark/30 bg-white/80 px-3.5 py-1.5 shadow-subtle backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-burgundy animate-pulse" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold tracking-widest text-burgundy uppercase">
                HANIIS CREATIONS
              </span>
              <span className="text-champagne-dark" aria-hidden="true">•</span>
              <span className="text-[11px] sm:text-xs font-medium text-espresso-muted">
                Hyderabad
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif font-bold text-espresso leading-[1.12] tracking-tight">
              Crafting Celebrations.{' '}
              <span className="text-burgundy block sm:inline font-normal italic">
                Empowering Lives.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-espresso-muted max-w-xl leading-relaxed">
              {FEATURE_FLAGS.ENABLE_FOUNDATION
                ? 'From life’s biggest milestones to exquisite personal moments, we craft bespoke celebrations across Hyderabad and beyond—while actively empowering local artisan communities through the social-impact mission of the Haniis Foundation.'
                : 'From life’s biggest milestones to exquisite personal moments, we craft bespoke luxury celebrations, thematic decor, couture styling, and unforgettable experiences across Hyderabad and beyond.'}
            </p>

            {/* Active Category Teaser */}
            <div className="p-4 rounded-xl border border-champagne/50 bg-white/85 shadow-card backdrop-blur-sm transition-all duration-300">
              <div className="flex items-center justify-between text-xs font-semibold text-espresso-muted mb-1">
                <span className="uppercase tracking-wider text-burgundy flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
                  Featured In Focus ({activeCategory.number} / {String(total).padStart(2, '0')})
                </span>
                <span className="text-champagne-dark font-mono font-bold">
                  {activeCategory.shortName}
                </span>
              </div>
              <p className="text-sm font-semibold text-espresso">
                {activeCategory.tagline}
              </p>
              <p className="text-xs text-espresso-muted mt-1 line-clamp-2">
                {activeCategory.description}
              </p>
            </div>

            {/* CTAs — 4 Clearly Distinguishable Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="burgundy"
                size="lg"
                className="px-6 shadow-md hover:shadow-lg transition-all"
                asChild
              >
                <Link href="/services" aria-label="Explore Our Services">
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-champagne-dark/50 bg-white/70 text-espresso hover:bg-ivory hover:border-burgundy px-5"
                onClick={() => setIsVideoModalOpen(true)}
                aria-label="Watch our brand story"
              >
                <Play className="h-4 w-4 mr-1.5 fill-burgundy text-burgundy" />
                <span>Watch Our Story</span>
              </Button>

              <Button
                variant="champagne"
                size="lg"
                className="shadow-sm hover:shadow-md transition-all px-5"
                asChild
              >
                <Link href="/plan" aria-label="Plan Your Celebration">
                  <Sparkles className="h-4 w-4 mr-1.5 text-burgundy" />
                  <span>Plan Your Celebration</span>
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                className="text-burgundy hover:bg-burgundy-light font-medium px-4"
                asChild
              >
                <Link href="/contact" aria-label="Contact Us">
                  <span>Contact Us</span>
                </Link>
              </Button>
            </div>

            {/* Navigation and Play/Pause Controls */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 bg-white/90 border border-champagne/40 rounded-full p-1 shadow-subtle">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="h-8 w-8 rounded-full flex items-center justify-center text-espresso-muted hover:text-burgundy hover:bg-champagne-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                  aria-label="Previous celebration category"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-mono font-bold text-espresso px-2">
                  {activeCategory.number}
                  <span className="text-espresso-light font-normal"> / {String(total).padStart(2, '0')}</span>
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="h-8 w-8 rounded-full flex items-center justify-center text-espresso-muted hover:text-burgundy hover:bg-champagne-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                  aria-label="Next celebration category"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="flex items-center gap-1.5 text-xs text-espresso-muted hover:text-espresso py-1 px-2.5 rounded-md hover:bg-white/60 transition-colors"
                aria-label={isPlaying ? 'Pause celebration tour' : 'Resume celebration tour'}
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-burgundy" />
                    <span>Auto-tour on</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-espresso-muted" />
                    <span>Paused</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ─── RIGHT VISUAL AREA: SEMI-CIRCULAR CELEBRATION NAVIGATOR (Cols 7-12) ─── */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            
            {/* Desktop Curved Track Viewport (Hidden on Mobile) */}
            <div className="hidden lg:block relative w-[520px] h-[560px] overflow-visible">
              
              {/* Semi-circular track SVG line */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 520 560"
                fill="none"
                aria-hidden="true"
              >
                {/* Outer guide track */}
                <path
                  d="M 440 30 A 250 250 0 0 0 440 530"
                  stroke="#E9D1A7"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                  className="opacity-70"
                />
                {/* Subtle spotlight glow ring */}
                <circle cx="210" cy="280" r="190" stroke="#E9D1A7" strokeWidth="1" className="opacity-30" />
              </svg>

              {/* 1. Featured Spotlight Card (Center-left of track, moving into focus) */}
              <div className="absolute left-6 top-8 w-[340px] h-[480px] z-20">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, x: 25 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, x: -25 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full rounded-2xl overflow-hidden shadow-modal border-2 border-champagne bg-white group cursor-pointer"
                  >
                    <Link href={activeCategory.href} className="block w-full h-full focus:outline-none focus:ring-2 focus:ring-burgundy rounded-2xl">
                      {/* Featured Image */}
                      <Image
                        src={activeCategory.image}
                        alt={`${activeCategory.name} celebration showcase`}
                        fill
                        sizes="(max-width: 1200px) 340px, 380px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        priority
                      />

                      {/* Editorial Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/35 to-transparent" />

                      {/* Top Category Badge */}
                      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                        <span className="rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-burgundy shadow-sm border border-champagne/40">
                          {activeCategory.number}
                        </span>
                        <span className="rounded-full bg-burgundy/90 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                          {activeCategory.shortName}
                        </span>
                      </div>

                      {/* Bottom Editorial Caption */}
                      <div className="absolute bottom-0 inset-x-0 p-5 text-white z-10 space-y-1.5">
                        <h2 className="text-2xl font-serif font-bold tracking-tight text-ivory-light group-hover:text-champagne transition-colors">
                          {activeCategory.name}
                        </h2>
                        <p className="text-xs text-ivory/90 font-medium line-clamp-2 leading-relaxed">
                          {activeCategory.tagline}
                        </p>
                        <div className="pt-2 flex items-center text-xs font-semibold text-champagne group-hover:translate-x-1 transition-transform">
                          <span>Discover Experience</span>
                          <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 2. Smaller preview chips positioned along the curved track */}
              {HERO_CATEGORIES.map((cat, idx) => {
                const isSelected = idx === activeIndex;
                const { x, y } = getCoordinates(idx);

                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    animate={
                      shouldReduceMotion
                        ? {}
                        : {
                            left: x - 28,
                            top: y - 28,
                            scale: isSelected ? 1.18 : 0.95,
                          }
                    }
                    transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    style={{ position: 'absolute' }}
                    className={cn(
                      'group z-30 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy flex items-center justify-center p-0.5',
                      isSelected
                        ? 'ring-4 ring-burgundy/30 shadow-lg'
                        : 'hover:scale-110 opacity-80 hover:opacity-100 shadow-card'
                    )}
                    aria-label={`Select ${cat.name} celebration category`}
                    aria-current={isSelected ? 'true' : 'false'}
                  >
                    <div
                      className={cn(
                        'relative h-14 w-14 rounded-full overflow-hidden border-2 bg-white transition-all',
                        isSelected ? 'border-burgundy' : 'border-champagne group-hover:border-burgundy-rose'
                      )}
                    >
                      <Image
                        src={cat.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                      <div
                        className={cn(
                          'absolute inset-0 transition-opacity',
                          isSelected ? 'bg-burgundy/20' : 'bg-black/20 group-hover:bg-transparent'
                        )}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-mono font-bold text-white drop-shadow-md">
                        {cat.number}
                      </span>
                    </div>

                    {/* Tooltip Label On Hover */}
                    <span className="absolute left-full ml-2 hidden lg:group-hover:inline-block whitespace-nowrap rounded-md bg-espresso text-ivory-light text-[11px] font-medium px-2 py-1 shadow-md z-40 pointer-events-none">
                      {cat.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Viewport: Compact touch-ready responsive hero card & chips */}
            <div className="block lg:hidden w-full space-y-4">
              {/* Featured Mobile Card */}
              <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] max-h-[420px] rounded-2xl overflow-hidden shadow-elevated border border-champagne bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full"
                  >
                    <Link href={activeCategory.href} className="block w-full h-full">
                      <Image
                        src={activeCategory.image}
                        alt={activeCategory.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/40 to-transparent" />
                      
                      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-burgundy">
                          {activeCategory.number}
                        </span>
                        <span className="rounded-full bg-burgundy text-white px-2.5 py-0.5 text-xs font-semibold uppercase">
                          {activeCategory.shortName}
                        </span>
                      </div>

                      <div className="absolute bottom-0 inset-x-0 p-4 text-white z-10 space-y-1">
                        <h2 className="text-xl font-serif font-bold text-ivory-light">
                          {activeCategory.name}
                        </h2>
                        <p className="text-xs text-ivory/90 line-clamp-1">
                          {activeCategory.tagline}
                        </p>
                        <span className="inline-flex items-center text-xs font-semibold text-champagne pt-1">
                          View Celebrations <ArrowRight className="h-3 w-3 ml-1" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile Category Selector Chips (Horizontal scrollable with zero page overflow) */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
                {HERO_CATEGORIES.map((cat, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'shrink-0 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-all border',
                        isSelected
                          ? 'bg-burgundy text-white border-burgundy shadow-sm'
                          : 'bg-white text-espresso-muted border-champagne hover:border-burgundy/40'
                      )}
                    >
                      <span className="font-mono font-bold text-[10px] opacity-75">{cat.number}</span>
                      <span>{cat.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ─── Story Video Modal ─── */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Haniis Brand Story Video"
          >
            <div className="relative w-full max-w-3xl rounded-2xl bg-white border border-champagne overflow-hidden shadow-modal">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-ivory-light">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-burgundy" />
                  <h3 className="text-sm font-bold text-espresso">
                    Haniis Creations — Our Craft &amp; Story
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="rounded-lg p-1.5 text-espresso-muted hover:text-espresso hover:bg-white transition-colors"
                  aria-label="Close story player"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Video Player */}
              <div className="relative aspect-video bg-espresso flex items-center justify-center overflow-hidden">
                <video
                  src="/videos/haniis-story.mp4"
                  controls
                  autoPlay
                  playsInline
                  poster="/images/showcase/wedding-mandap.jpg"
                  className="w-full h-full object-cover"
                >
                  <track kind="captions" />
                  Your browser does not support the video tag.
                </video>
              </div>
              {/* Modal Footer */}
              <div className="p-4 bg-ivory-light border-t border-border flex items-center justify-between">
                <p className="text-xs text-espresso-muted">
                  Authentic celebrations and artisan craft in Hyderabad.
                </p>
                <Button
                  variant="champagne"
                  size="sm"
                  onClick={() => {
                    setIsVideoModalOpen(false);
                    const storySection = document.getElementById('our-story');
                    if (storySection) {
                      storySection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Read Full Story
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
