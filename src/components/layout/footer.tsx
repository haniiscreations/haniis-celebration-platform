import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO, FEATURE_FLAGS } from '@haniis/config';

const footerLinks = {
  celebrations: [
    { name: 'Weddings', href: '/celebrations/wedding' },
    { name: 'Birthdays', href: '/celebrations/birthday' },
    { name: 'Engagements', href: '/celebrations/engagement' },
    { name: 'Corporate Events', href: '/celebrations/corporate-event' },
    { name: 'Baby Showers', href: '/celebrations/baby-shower' },
    { name: 'All Celebrations', href: '/celebrations' },
  ],
  services: [
    { name: 'Event Management', href: '/services/event-management' },
    { name: 'Decoration', href: '/services/decoration' },
    { name: 'Entertainment', href: '/services/entertainment' },
    { name: 'Photography', href: '/services/photography' },
    { name: 'Makeup & Beauty', href: '/services/makeup-beauty' },
    { name: 'Designer Studio', href: '/services/designer-studio' },
  ],
  company: [
    { name: 'About Haniis', href: '/about' },
    { name: 'Celebration Planner', href: '/plan' },
    { name: 'Portfolio & Work', href: '/gallery' },
    { name: 'Packages & Services', href: '/packages' },
    ...(FEATURE_FLAGS.ENABLE_FOUNDATION ? [{ name: 'Haniis Foundation', href: '/foundation' }] : []),
    { name: 'Contact Us', href: '/contact' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-text-primary text-text-inverse">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500 rounded-lg">
              <div className="bg-white/95 px-3 py-1.5 rounded-lg shadow-sm">
                <Image
                  src="/logo.png"
                  alt="Haniis Creations Pvt. Ltd."
                  width={150}
                  height={50}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-gray-300 mb-6 max-w-xs leading-relaxed">
              {COMPANY_INFO.tagline}. Plan, customize, book, and celebrate your special moments across Hyderabad and beyond.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href={`tel:${COMPANY_INFO.contact.primaryPhone}`}
                className="flex items-center gap-2.5 text-sm text-gray-300 hover:text-haniis-400 transition-colors"
                aria-label={`Call primary phone ${COMPANY_INFO.contact.primaryPhone}`}
              >
                <Phone className="h-4 w-4 shrink-0 text-haniis-400" />
                <span>{COMPANY_INFO.contact.primaryPhone}</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.contact.secondaryPhone}`}
                className="flex items-center gap-2.5 text-sm text-gray-300 hover:text-haniis-400 transition-colors"
                aria-label={`Call secondary phone ${COMPANY_INFO.contact.secondaryPhone}`}
              >
                <Phone className="h-4 w-4 shrink-0 text-haniis-400" />
                <span>{COMPANY_INFO.contact.secondaryPhone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-2.5 text-sm text-gray-300 hover:text-haniis-400 transition-colors"
                aria-label={`Email ${COMPANY_INFO.contact.email}`}
              >
                <Mail className="h-4 w-4 shrink-0 text-haniis-400" />
                <span className="break-all">{COMPANY_INFO.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-sm text-gray-300 pt-1">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-haniis-400" />
                <address className="not-italic text-xs leading-relaxed text-gray-300">
                  {COMPANY_INFO.address.formatted}
                </address>
              </div>
            </div>
          </div>


          {/* Celebrations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Celebrations
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.celebrations.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-haniis-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-haniis-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-haniis-400 transition-colors"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-haniis-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}

            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">
                Follow Us
              </h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-colors hover:bg-haniis-600 hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-colors hover:bg-haniis-600 hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-colors hover:bg-haniis-600 hover:text-white"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="text-xs text-gray-500">
              © {currentYear} Haniis Creations Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-xs text-gray-500">
              Hyderabad • Telangana • Andhra Pradesh
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
