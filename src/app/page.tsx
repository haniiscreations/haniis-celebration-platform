import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/hero-section';
import { OurStorySection } from '@/components/sections/our-story-section';
import { CelebrationCategoriesSection } from '@/components/sections/celebrations-section';
import { ServicesSection } from '@/components/sections/services-section';
import { BoutiqueBeautySection } from '@/components/sections/boutique-beauty-section';
import { PopularPackagesSection } from '@/components/sections/packages-section';
import { WhyHaniisSection } from '@/components/sections/why-haniis-section';
import { HowItWorksSection } from '@/components/sections/how-it-works-section';
import { GallerySection } from '@/components/sections/gallery-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { PartnersSection } from '@/components/sections/partners-section';
import { FAQSection } from '@/components/sections/faq-section';
import { ContactSection } from '@/components/sections/contact-section';
import { WhatsAppCtaSection } from '@/components/sections/whatsapp-cta-section';

/* ─── Homepage metadata ─── */

export const metadata: Metadata = {
  title: 'One Stop Solution for Every Celebration',
  description:
    'Haniis Creations Pvt. Ltd. — Hyderabad\'s premier celebration platform. Plan weddings, birthdays, corporate events and more with expert decoration, entertainment, photography, and designer studio services.',
  alternates: {
    canonical: '/',
  },
};

/**
 * Homepage — React Server Component.
 * Composes homepage sections in order per the redesign specifications.
 * Business data is pulled from @haniis/config — zero invented content.
 * Client interactivity is isolated to leaf components.
 */
export default function HomePage() {
  return (
    <>
      {/* 1. Hero: Single Full-Screen Photographic Experience */}
      <HeroSection />

      {/* 2. Celebration Discovery: Restrained Photography-Led Grid */}
      <CelebrationCategoriesSection />

      {/* 3. Our Story: More Than Celebrations, A Meaningful Journey */}
      <OurStorySection />

      {/* 4. Services */}
      <ServicesSection />

      {/* 5. Boutique & Beauty Studios */}
      <BoutiqueBeautySection />

      {/* 6. Popular Packages */}
      <PopularPackagesSection />

      {/* 7. Why Haniis */}
      <WhyHaniisSection />

      {/* 8. How It Works */}
      <HowItWorksSection />

      {/* 9. Gallery / Portfolio */}
      <GallerySection />

      {/* 10. Testimonials */}
      <TestimonialsSection />

      {/* 11. Partners / Vendor ecosystem */}
      <PartnersSection />

      {/* 12. FAQ */}
      <FAQSection />

      {/* 13. Contact / Enquiry */}
      <ContactSection />

      {/* 14. WhatsApp CTA */}
      <WhatsAppCtaSection />
    </>
  );
}

