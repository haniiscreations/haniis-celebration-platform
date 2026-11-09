import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppFab } from '@/components/layout/whatsapp-fab';
import { SiteChrome } from '@/components/layout/site-chrome';
import { getSiteUrl, CANONICAL_ORIGIN } from '@haniis/config';
import '@designcodeio/threeui/style.css';
import './globals.css';

/* ─── Fonts ─── */

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
});

/* ─── Viewport ─── */

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#cd5222',
};

/* ─── Root Metadata ─── */

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Haniis Creations — One Stop Solution for Every Celebration',
    template: '%s | Haniis Creations',
  },
  description:
    'Haniis Creations Pvt. Ltd. is Hyderabad\'s premier celebration platform. Plan, customize, and book weddings, birthdays, corporate events and more. Expert decoration, entertainment, photography & designer studio services.',
  keywords: [
    'event planners Hyderabad',
    'wedding planners Hyderabad',
    'birthday decorators Hyderabad',
    'event management Hyderabad',
    'celebration planner Hyderabad',
    'wedding decoration Hyderabad',
    'entertainment for events Hyderabad',
    'Haniis Creations',
    'Book The Celebrations',
  ],
  authors: [{ name: 'Haniis Creations Pvt. Ltd.' }],
  creator: 'Haniis Creations Pvt. Ltd.',
  publisher: 'Haniis Creations Pvt. Ltd.',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Haniis Creations',
    title: 'Haniis Creations — One Stop Solution for Every Celebration',
    description:
      'Plan, customize, and book your perfect celebration with Haniis Creations. Weddings, birthdays, corporate events and more across Hyderabad.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Haniis Creations — One Stop Solution for Every Celebration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haniis Creations — One Stop Solution for Every Celebration',
    description:
      'Plan, customize, and book your perfect celebration with Haniis Creations.',
    images: ['/og-image.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Haniis Creations Pvt. Ltd.',
  image: `${CANONICAL_ORIGIN}/logo.png`,
  '@id': `${CANONICAL_ORIGIN}/#localbusiness`,
  url: CANONICAL_ORIGIN,
  telephone: '+917799512357',
  email: 'haniiscreationspvtltd@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'HIG15, Ground floor, PHASE 9, KPHB Colony',
    addressLocality: 'Hyderabad',
    postalCode: '500085',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://instagram.com/haniiscreations',
    'https://facebook.com/haniiscreations',
    'https://youtube.com/haniiscreations',
  ],
};

/* ─── Root Layout ─── */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        {/* Structured Data for Local Business SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-haniis-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <SiteChrome
          header={<Header />}
          footer={<Footer />}
          whatsapp={<WhatsAppFab />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
