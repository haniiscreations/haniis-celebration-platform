import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { GalleryClient } from '@/components/gallery/gallery-client';

export const metadata: Metadata = {
  title: 'Portfolio & Work — Celebrations by Haniis Creations Hyderabad',
  description:
    'Browse our verified portfolio of weddings, milestone birthdays, corporate galas, handcrafted couture, and stage decor in Hyderabad.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-champagne-light/50 to-surface py-12 sm:py-16 border-b border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Work / Portfolio' }]} />
          <div className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
                Verified Celebration Showcase
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso tracking-tight">
                Crafted Memories, Captured Forever
              </h1>
              <p className="text-base sm:text-lg text-espresso-muted max-w-2xl">
                Explore real setups, grand mandaps, bespoke bridal couture, and milestone festivities delivered across Hyderabad and Telangana.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Button variant="outline" size="sm" asChild>
                <Link href="/contact">Request Custom Concept</Link>
              </Button>
              <Button variant="burgundy" size="sm" asChild>
                <Link href="/plan">
                  <Sparkles className="h-4 w-4 mr-1 text-champagne" />
                  Plan Your Celebration
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery with Real Photos and Interactive Lightbox */}
      <section className="py-10 sm:py-12 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>
    </div>
  );
}
