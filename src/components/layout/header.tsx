'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', href: '/' },
  { name: 'Celebrations', href: '/celebrations' },
  { name: 'Services', href: '/services' },
  { name: 'Packages', href: '/packages' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on Escape key press
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isContactActive = pathname === '/contact';
  const isHome = pathname === '/';

  return (
    <header
      className={cn(
        'w-full z-50 transition-colors duration-200',
        isHome
          ? 'absolute top-0 left-0 right-0 bg-[#F6F3EA]/92 backdrop-blur-md border-b border-[#E8E2D5]/70 shadow-[0_1px_4px_0_rgba(11,48,40,0.04)]'
          : 'sticky top-0 bg-[#F6F3EA]/95 backdrop-blur-md border-b border-[#E8E2D5] shadow-[0_1px_4px_0_rgba(11,48,40,0.03)]'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          
          {/* Left: Original Haniis logo at natural proportions + brand name & tagline */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3028] rounded-lg min-w-0"
            aria-label="Haniis Creations — One Stop Solution for Every Celebration"
          >
            <div className="relative h-9 w-9 sm:h-12 sm:w-12 aspect-[1201/1253] shrink-0">
              <Image
                src="/logo.png"
                alt="Haniis Creations Logo"
                width={48}
                height={50}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base lg:text-lg font-bold tracking-wider uppercase leading-tight font-heading text-[#0B3028] truncate">
                Haniis Creations
              </span>
              <span className="hidden sm:block text-[10px] sm:text-[11px] tracking-wide sm:tracking-wider leading-tight font-medium text-[#52665F] truncate">
                One Stop Solution for Every Celebration
              </span>
            </div>
          </Link>

          {/* Right: Desktop Single-Row Navigation + Highlighted Contact + Primary CTA */}
          <div className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7 shrink-0">
            {/* Standard Nav Links */}
            <nav className="flex items-center gap-4 xl:gap-6" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname?.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'text-sm font-medium transition-colors tracking-wide py-1 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3028] rounded-md relative',
                      isActive
                        ? 'text-[#0B3028] font-semibold after:absolute after:bottom-0 after:left-1 after:right-1 after:h-0.5 after:bg-[#C8A25D] after:rounded-full'
                        : 'text-[#0B3028]/85 hover:text-[#0B3028]'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Highlighted Contact Button + Primary Plan My Celebration CTA */}
            <div className="flex items-center gap-3">
              {/* Highlight Contact: Filled Jewel Noir Green (#0B3028) with ivory text, no icon */}
              <Link
                href="/contact"
                className={cn(
                  'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3028] shadow-sm',
                  isContactActive
                    ? 'bg-[#134439] text-[#F6F3EA] ring-2 ring-[#C8A25D]/50'
                    : 'bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] hover:shadow'
                )}
                aria-current={isContactActive ? 'page' : undefined}
              >
                Contact
              </Link>

              {/* Primary CTA: Champagne-gold fill with deep Jewel Noir Green text for optimal contrast */}
              <Link
                href="/plan-your-celebration"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8A25D] hover:bg-[#D4AF6B] active:bg-[#B8924D] text-[#0B3028] border border-[#B8924D]/40 px-4 py-2 sm:px-4.5 sm:py-2 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3028]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#0B3028]" aria-hidden="true" />
                <span>Plan My Celebration</span>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg p-2 text-[#0B3028] hover:bg-[#EAE4D5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3028]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={cn(
          'lg:hidden transition-all duration-300 ease-in-out overflow-hidden bg-[#F6F3EA] border-b border-[#E8E2D5]',
          isMobileMenuOpen ? 'max-h-[90vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 py-5 space-y-1.5" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname?.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'block rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors',
                  isActive
                    ? 'bg-[#EAE4D5] text-[#0B3028] font-semibold'
                    : 'text-[#0B3028]/90 hover:bg-[#EAE4D5]/70 hover:text-[#0B3028]'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            );
          })}

          {/* Highlighted Contact button on mobile */}
          <div className="pt-3 border-t border-[#E8E2D5] mt-2 space-y-2.5">
            <Link
              href="/contact"
              className={cn(
                'flex items-center justify-center rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-4 py-2.5 text-base font-semibold transition-colors shadow-sm',
                isContactActive && 'ring-2 ring-[#C8A25D]'
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>

            {/* Primary Plan My Celebration CTA button on mobile */}
            <Link
              href="/plan-your-celebration"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#C8A25D] hover:bg-[#D4AF6B] text-[#0B3028] border border-[#B8924D]/40 px-4 py-3 text-base font-semibold transition-colors shadow-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Sparkles className="h-4 w-4 text-[#0B3028]" aria-hidden="true" />
              <span>Plan My Celebration</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
