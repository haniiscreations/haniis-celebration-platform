import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const GALLERY_CATEGORIES = [
  { name: 'Weddings', slug: 'weddings' },
  { name: 'Birthdays', slug: 'birthdays' },
  { name: 'Decorations', slug: 'decorations' },
  { name: 'Designer Studio', slug: 'fashion' },
  { name: 'Makeup & Beauty', slug: 'makeup' },
  { name: 'Entertainment', slug: 'entertainment' },
];

const SHOWCASE_TILES = [
  { span: 'md:col-span-2 md:row-span-2', label: 'Grand Wedding Mandap & Stage', image: '/images/showcase/wedding-mandap.jpg', tag: 'Wedding' },
  { span: '', label: 'Candid Wedding Photography', image: '/images/showcase/wedding-photography.jpg', tag: 'Photography' },
  { span: '', label: 'Bespoke Designer Couture', image: '/images/showcase/bridal-couture.jpg', tag: 'Designer Studio' },
  { span: '', label: 'Theme Birthday Balloon Decor', image: '/images/showcase/birthday-balloon.jpg', tag: 'Birthday' },
  { span: 'md:col-span-2', label: 'Corporate Gala Stage & Lighting', image: '/images/showcase/corporate-gala.jpg', tag: 'Corporate' },
];

export function GallerySection() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface-muted"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
              Our Visual Portfolio
            </p>
            <h2
              id="gallery-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary"
            >
              Celebrations We&apos;ve Created
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-haniis-600 hover:text-haniis-700 transition-colors group shrink-0"
          >
            View Full Portfolio
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2 mb-8" role="list" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/gallery?category=${cat.slug}`}
              role="listitem"
              className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-text-secondary transition-all hover:border-haniis-300 hover:bg-haniis-50 hover:text-haniis-700"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Gallery mosaic grid with real photography */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {SHOWCASE_TILES.map((tile, i) => (
            <Link
              key={i}
              href="/gallery"
              aria-label={`View portfolio — ${tile.label}`}
              className={`group relative overflow-hidden rounded-2xl bg-haniis-900 transition-all hover:shadow-elevated hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500 ${tile.span}`}
            >
              <Image
                src={tile.image}
                alt={tile.label}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-75 group-hover:opacity-60 transition-opacity"
                aria-hidden="true"
              />

              {/* Tag pill */}
              <div className="absolute top-3 left-3 z-10">
                <span className="rounded-full bg-black/40 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
                  {tile.tag}
                </span>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                <p className="text-sm font-bold text-white group-hover:text-haniis-200 transition-colors leading-snug">
                  {tile.label}
                </p>
              </div>
            </Link>
          ))}
        </div>


        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-haniis-600 hover:text-haniis-700 transition-colors group"
          >
            See all our celebrations
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
