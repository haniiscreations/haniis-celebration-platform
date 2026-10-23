'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';
import { COMPANY_INFO, FEATURE_FLAGS } from '@haniis/config';
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Celebrations', href: '/celebrations' },
  {
    name: 'Services',
    href: '/services',
    children: [
      { name: 'All Services', href: '/services' },
      { name: 'Event Management', href: '/services/event-management' },
      { name: 'Decoration', href: '/services/decoration' },
      { name: 'Entertainment', href: '/services/entertainment' },
      { name: 'Designer Studio', href: '/services/designer-studio' },
      { name: 'Makeup & Beauty', href: '/services/makeup-beauty' },
      { name: 'Photography', href: '/services/photography' },
      { name: 'Other Services', href: '/services/other-services' },
    ],
  },
  {
    name: 'Boutique & Beauty',
    href: '/boutique',
    children: [
      { name: 'Haniis Designer Studio (Boutique)', href: '/boutique' },
      { name: 'Haniis Beauty & Makeup Studio', href: '/beauty-makeup' },
    ],
  },
  { name: 'Portfolio', href: '/gallery' },
  ...(FEATURE_FLAGS.ENABLE_FOUNDATION ? [{ name: 'Foundation', href: '/foundation' }] : []),
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Close open dropdown or mobile menu on Escape key press
  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (openDropdown) setOpenDropdown(null);
        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openDropdown, isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur-sm supports-[backdrop-filter]:bg-surface/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo — exact original artwork */}
          <Link href="/" className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-lg">
            <div className="relative h-11 sm:h-14 w-32 sm:w-40 flex items-center">
              <Image
                src="/logo.png"
                alt="Haniis Creations Pvt. Ltd."
                width={160}
                height={56}
                className="h-full w-auto object-contain transition-transform group-hover:scale-[1.02]"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:gap-1.5" aria-label="Main navigation">
            {navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href ||
                    (item.children && item.children.some((c) => pathname === c.href || pathname?.startsWith(c.href)));

              const isDropdownOpen = openDropdown === item.name;

              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  {item.children ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isDropdownOpen ? null : item.name)}
                        aria-expanded={isDropdownOpen}
                        aria-haspopup="true"
                        className={cn(
                          'flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-burgundy hover:bg-champagne-light/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy',
                          isActive
                            ? 'text-burgundy bg-champagne-light/70 font-semibold'
                            : 'text-text-secondary'
                        )}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", isDropdownOpen && "rotate-180")} />
                      </button>

                      {/* Dropdown Menu */}
                      <div
                        className={cn(
                          'absolute left-0 top-full w-64 pt-1.5 transition-all duration-200 z-50',
                          isDropdownOpen
                            ? 'visible opacity-100 translate-y-0'
                            : 'invisible opacity-0 -translate-y-1 pointer-events-none'
                        )}
                      >
                        <div className="rounded-xl border border-champagne/40 bg-surface p-2 shadow-elevated">
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={cn(
                                'block rounded-lg px-3 py-2 text-xs font-medium transition-colors hover:bg-champagne-light/60 hover:text-burgundy',
                                pathname === child.href
                                  ? 'text-burgundy bg-champagne-light/80 font-semibold'
                                  : 'text-text-secondary'
                              )}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-burgundy hover:bg-champagne-light/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy',
                        isActive
                          ? 'text-burgundy bg-champagne-light/70 font-semibold'
                          : 'text-text-secondary'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/contact" aria-label="Contact Haniis Creations">
                Contact Us
              </Link>
            </Button>
            <Button variant="burgundy" size="sm" asChild>
              <Link href="/plan">
                <Sparkles className="h-4 w-4 mr-1 text-champagne" />
                Plan Your Celebration
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-muted lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          'border-t border-border bg-surface lg:hidden transition-all duration-300 ease-in-out overflow-hidden',
          isMobileMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 py-4 space-y-1" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <div key={item.name}>
              <Link
                href={item.href}
                className="block rounded-lg px-4 py-2.5 text-base font-medium text-text-primary transition-colors hover:bg-champagne-light hover:text-burgundy"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
              {item.children && (
                <div className="ml-4 space-y-1 border-l-2 border-border-muted pl-4">
                  {item.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block rounded-lg px-3 py-1.5 text-sm text-text-secondary transition-colors hover:bg-champagne-light hover:text-burgundy"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="space-y-2.5 pt-4 border-t border-border-muted">
            <Button variant="burgundy" size="lg" className="w-full justify-center" asChild>
              <Link href="/plan" onClick={() => setIsMobileMenuOpen(false)}>
                <Sparkles className="h-4 w-4 mr-1 text-champagne" />
                Plan Your Celebration
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full justify-center" asChild>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                Contact Us
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>

  );
}
