'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ChevronLeft, ChevronRight, Eye, Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  image: string;
  span?: string;
  location?: string;
  description?: string;
}

export const VERIFIED_PORTFOLIO_ITEMS: GalleryItem[] = [
  {
    id: 'port-1',
    title: 'Grand Royal Mandap & Floral Stage',
    category: 'weddings',
    categoryLabel: 'Weddings & Decor',
    image: '/images/showcase/wedding-mandap.jpg',
    span: 'md:col-span-2 md:row-span-2',
    location: 'Hyderabad Convention Center',
    description: 'Bespoke floral architecture, golden temple-inspired pillars, and ambient chandelier illumination.',
  },
  {
    id: 'port-2',
    title: 'Candid Moments & Bridal Elegance',
    category: 'photography',
    categoryLabel: 'Photography',
    image: '/images/showcase/wedding-photography.jpg',
    span: '',
    location: 'Hyderabad Heritage Venue',
    description: 'High-definition candid photojournalism capturing unscripted family emotion and rituals.',
  },
  {
    id: 'port-3',
    title: 'Handcrafted Bridal Couture & Zardozi',
    category: 'boutique',
    categoryLabel: 'Boutique & Fashion',
    image: '/images/showcase/bridal-couture.jpg',
    span: '',
    location: 'Haniis Designer Studio, KPHB Colony',
    description: 'Custom crimson velvet bridal lehenga with intricate hand-embroidered zardozi and antique gold work.',
  },
  {
    id: 'port-4',
    title: 'Fairytale Theme Birthday Balloon Art',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    image: '/images/showcase/birthday-balloon.jpg',
    span: '',
    location: 'Jubilee Hills, Hyderabad',
    description: 'Whimsical pastel arch styling, organic balloon garlands, neon signage, and character accents.',
  },
  {
    id: 'port-5',
    title: 'Annual Corporate Gala & Tech Stage',
    category: 'corporate',
    categoryLabel: 'Corporate',
    image: '/images/showcase/corporate-gala.jpg',
    span: 'md:col-span-2',
    location: 'HICC Novotel, Hyderabad',
    description: 'Panoramic LED backdrop, precision stage lighting, intelligent beams and executive guest hospitality.',
  },
  {
    id: 'port-6',
    title: 'Traditional Floral Engagement Setting',
    category: 'weddings',
    categoryLabel: 'Weddings & Decor',
    image: '/images/showcase/engagement-stage.jpg',
    span: '',
    location: 'Gachibowli, Hyderabad',
    description: 'South Indian brass urli decor, cascading marigold and jasmine garlands with backdrop silk drapes.',
  },
  {
    id: 'port-7',
    title: 'Live Acoustic Band & Musical Night',
    category: 'entertainment',
    categoryLabel: 'Entertainment',
    image: '/images/showcase/live-band.jpg',
    span: '',
    location: 'Secunderabad Club',
    description: 'Curated instrumentalists, vocalists, acoustic sound engineering and stage setup for Sangeet night.',
  },
  {
    id: 'port-8',
    title: 'Traditional Griha Pravesham Decor',
    category: 'festivals',
    categoryLabel: 'Festivals & Cultural',
    image: '/images/showcase/housewarming.jpg',
    span: 'md:col-span-2',
    location: 'KPHB Colony, Hyderabad',
    description: 'Warm traditional doorway torans, auspicious rangoli flower petals, and divine sanctum floral styling.',
  },
  {
    id: 'port-9',
    title: 'Bespoke Anniversary Candlelight Dinner',
    category: 'birthdays',
    categoryLabel: 'Milestones',
    image: '/images/showcase/anniversary-dinner.jpg',
    span: '',
    location: 'Hyderabad Outdoor Terrace',
    description: 'Intimate fairy-light canopy, candlelit table setting, customized floral centerpieces and personalized dining.',
  },
  {
    id: 'port-10',
    title: 'Joyous Baby Shower & Seemantham',
    category: 'milestones',
    categoryLabel: 'Milestones',
    image: '/images/showcase/baby-shower.jpg',
    span: '',
    location: 'Madhapur, Hyderabad',
    description: 'Graceful floral cradle styling, baby-themed dessert counters, and cultural photo backdrops.',
  },
];

const CATEGORIES = [
  { slug: 'all', label: 'All Portfolio' },
  { slug: 'weddings', label: 'Weddings & Engagements' },
  { slug: 'birthdays', label: 'Birthdays & Milestones' },
  { slug: 'corporate', label: 'Corporate Events' },
  { slug: 'boutique', label: 'Boutique & Couture' },
  { slug: 'photography', label: 'Photography' },
  { slug: 'entertainment', label: 'Entertainment' },
  { slug: 'festivals', label: 'Festivals & Cultural' },
];

export function GalleryClient({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [selectedCategory, setSelectedCategory] = React.useState(initialCategory);
  const [activeItemIndex, setActiveItemIndex] = React.useState<number | null>(null);

  const filteredItems = React.useMemo(() => {
    if (selectedCategory === 'all') return VERIFIED_PORTFOLIO_ITEMS;
    return VERIFIED_PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeItemIndex !== null ? filteredItems[activeItemIndex] : null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeItemIndex !== null) {
      setActiveItemIndex((activeItemIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeItemIndex !== null) {
      setActiveItemIndex((activeItemIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 pt-2 pb-4">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold transition-all shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy',
                isActive
                  ? 'bg-burgundy text-white shadow-sm'
                  : 'bg-white text-espresso-muted border border-champagne/60 hover:bg-champagne-light hover:text-burgundy'
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Empty State Check */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-champagne-dark/40 bg-ivory/30 max-w-xl mx-auto space-y-3">
          <Sparkles className="h-8 w-8 text-burgundy mx-auto" />
          <h3 className="text-lg font-serif font-bold text-espresso">
            New Celebrations Coming Soon
          </h3>
          <p className="text-xs text-espresso-muted">
            Our team regularly documents recent celebrations in Hyderabad. For specific portfolios or bespoke references, get in touch directly.
          </p>
          <div className="pt-2">
            <Button variant="burgundy" size="sm" asChild>
              <Link href="/contact">Inquire for Celebration Photos</Link>
            </Button>
          </div>
        </div>
      ) : (
        /* Responsive Gallery Grid with Real Photos */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-[240px] md:auto-rows-[270px]">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setActiveItemIndex(idx)}
              className={cn(
                'group relative overflow-hidden rounded-2xl bg-espresso cursor-pointer border border-champagne/40 shadow-card hover:shadow-modal transition-all',
                item.span || ''
              )}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveItemIndex(idx);
                }
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent opacity-80 group-hover:opacity-65 transition-opacity" />

              {/* Category Pill */}
              <div className="absolute top-3.5 left-3.5 z-10">
                <span className="rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-burgundy shadow-sm">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Quick View Icon */}
              <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="rounded-full bg-burgundy/80 text-white p-2 shadow-sm flex items-center justify-center">
                  <Eye className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10 space-y-1 text-white">
                <h3 className="text-base sm:text-lg font-serif font-bold text-ivory-light group-hover:text-champagne transition-colors">
                  {item.title}
                </h3>
                {item.location && (
                  <p className="text-xs text-champagne/90 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{item.location}</span>
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Accessible Modal Lightbox / Viewer */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItemIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/85 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl bg-white border border-champagne overflow-hidden shadow-modal flex flex-col max-h-[92vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-ivory-light">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-burgundy uppercase tracking-wider">
                    {activeItem.categoryLabel}
                  </span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-espresso">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItemIndex(null)}
                  className="rounded-lg p-2 text-espresso-muted hover:text-espresso hover:bg-white transition-colors"
                  aria-label="Close image preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Main Image Container */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-espresso flex items-center justify-center overflow-hidden">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 900px"
                  className="object-contain"
                  priority
                />

                {/* Left/Right Lightbox Arrows */}
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-espresso flex items-center justify-center shadow-md transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-espresso flex items-center justify-center shadow-md transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-5 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-border">
                <div className="space-y-1">
                  {activeItem.location && (
                    <p className="text-xs text-espresso-muted flex items-center gap-1.5 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-burgundy" />
                      {activeItem.location}
                    </p>
                  )}
                  {activeItem.description && (
                    <p className="text-xs text-espresso-muted max-w-lg leading-relaxed">
                      {activeItem.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/contact">Inquire Similar</Link>
                  </Button>
                  <Button variant="burgundy" size="sm" asChild>
                    <Link href="/plan">Plan Celebration</Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
