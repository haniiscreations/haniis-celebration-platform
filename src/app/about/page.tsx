import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, HeartHandshake, ShieldCheck, Palette, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { COMPANY_INFO, FEATURE_FLAGS } from '@haniis/config';

export const metadata: Metadata = {
  title: 'About Us — Haniis Creations Pvt. Ltd. Hyderabad',
  description:
    'Learn about Haniis Creations Pvt. Ltd. — Hyderabad’s premier celebration and design platform based in KPHB Colony. Our craft, our story, and our bespoke celebration services.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-champagne-light/50 to-surface py-12 sm:py-16 border-b border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About Us / Our Story' }]} />
          
          <div className="mt-6 max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
              Our Journey &amp; Values
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-espresso tracking-tight">
              More Than Celebrations,{' '}
              <span className="text-burgundy font-normal italic">
                A Meaningful Journey
              </span>
            </h1>
            <p className="text-base sm:text-lg text-espresso-muted leading-relaxed">
              Founded on the belief that life’s most cherished celebrations deserve thoughtful artistry, flawless execution, and genuine human warmth.
            </p>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-base text-espresso-muted leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-espresso">
                Rooted in Hyderabad, Dedicated to Family Memories
              </h2>
              <p>
                Operating from our flagship studio at HIG15, Phase 9, KPHB Colony, Hyderabad, <strong>Haniis Creations Pvt. Ltd.</strong> has established an integrated creative house for grand weddings, intimate engagements, milestone birthdays, and cultural festivities.
              </p>
              <p>
                Unlike conventional brokers or fragmented vendors, Haniis brings decoration, designer couture, makeup artistry, cinematic photography, sound engineering, and catering coordination under one dedicated management team.
              </p>
              <p>
                This cohesive structure eliminates the stress of managing multiple parties, giving your family the peace of mind to celebrate fully.
              </p>

              <div className="pt-2">
                <Button variant="burgundy" size="lg" asChild>
                  <Link href="/plan">
                    <Sparkles className="h-4 w-4 mr-1.5 text-champagne" />
                    Plan With Us
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card border border-champagne">
                  <Image
                    src="/images/showcase/wedding-mandap.jpg"
                    alt="Haniis Mandap Craftsmanship"
                    fill
                    sizes="(max-width: 768px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card border border-champagne mt-8">
                  <Image
                    src="/images/showcase/bridal-couture.jpg"
                    alt="Haniis Designer Studio Couture"
                    fill
                    sizes="(max-width: 768px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Verified Corporate Information */}
      <section className="py-14 bg-surface-muted border-y border-champagne/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
              Verified Corporate Details
            </span>
            <h3 className="text-xl font-serif font-bold text-espresso mt-1">
              Registered Office &amp; Operations
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-white border border-champagne/50 space-y-1.5">
              <span className="text-xs font-semibold text-espresso-muted">Legal Entity</span>
              <p className="text-sm font-bold text-espresso">{COMPANY_INFO.legalName}</p>
              <p className="text-xs text-espresso-muted">Hyderabad, Telangana, India</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-champagne/50 space-y-1.5">
              <span className="text-xs font-semibold text-espresso-muted">Physical Location</span>
              <p className="text-sm font-bold text-espresso">KPHB Colony Phase 9</p>
              <p className="text-xs text-espresso-muted">{COMPANY_INFO.address.formatted}</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-champagne/50 space-y-1.5">
              <span className="text-xs font-semibold text-espresso-muted">Direct Contact</span>
              <p className="text-sm font-bold text-espresso">{COMPANY_INFO.contact.primaryPhone}</p>
              <p className="text-xs text-espresso-muted">{COMPANY_INFO.contact.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation Teaser */}
      {FEATURE_FLAGS.ENABLE_FOUNDATION && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-foundation-green/10 text-foundation-green mx-auto flex items-center justify-center">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-espresso">
              Giving Back Through Haniis Foundation
            </h3>
            <p className="text-sm text-espresso-muted max-w-xl mx-auto leading-relaxed">
              We are committed to vocational skills, women&apos;s empowerment in tailoring and beauty, and grassroots development in Telangana.
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                className="border-foundation-green text-foundation-green hover:bg-foundation-green-light"
                asChild
              >
                <Link href="/foundation">
                  Explore Haniis Foundation
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
