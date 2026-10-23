import Link from 'next/link';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { company } from '@haniis/config';

/**
 * Direct Contact CTA Banner — persistent bottom-of-page call to action.
 * Encourages customers to speak directly with our celebration team or plan online.
 */
export function WhatsAppCtaSection() {
  const rawWa =
    process.env.NEXT_PUBLIC_COMPANY_WHATSAPP ||
    company.contact?.whatsapp ||
    company.whatsapp ||
    company.phone;
  const envWhatsapp = rawWa ? rawWa.replace(/[^0-9]/g, '') : '';
  const isWhatsappVerified = Boolean(
    envWhatsapp &&
    envWhatsapp.length >= 10 &&
    !envWhatsapp.includes('9999999999') &&
    !envWhatsapp.includes('0000000000')
  );
  const waDigits = envWhatsapp.length === 10 ? `91${envWhatsapp}` : envWhatsapp;
  const primaryPhone = company.phone;
  const primaryPhoneTel = `tel:${primaryPhone.replace(/\s+/g, '')}`;

  return (
    <section
      aria-label="Direct consultation call to action"
      className="py-14 sm:py-16 bg-gradient-to-br from-burgundy via-espresso to-burgundy-deep text-white border-t border-champagne/30"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 border border-champagne/40 mx-auto mb-6">
          <Phone className="h-8 w-8 text-champagne" aria-hidden="true" />
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-ivory-light mb-4">
          Ready to Plan Your Celebration?
        </h2>
        <p className="text-ivory/80 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Speak directly with our celebration specialists in Hyderabad. Bespoke curation, transparent pricing, and end-to-end coordination.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {isWhatsappVerified ? (
            <Button
              size="xl"
              variant="whatsapp"
              className="bg-[#25D366] hover:bg-[#20BD5A] shadow-lg w-full sm:w-auto"
              asChild
            >
              <a
                href={`https://wa.me/${waDigits}?text=${encodeURIComponent('Hi Haniis! I would like to plan a celebration. Can you help me?')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </Button>
          ) : (
            <Button
              size="xl"
              className="bg-champagne text-espresso hover:bg-[#DFC293] font-semibold shadow-lg w-full sm:w-auto"
              asChild
            >
              <a href={primaryPhoneTel}>
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {primaryPhone}
              </a>
            </Button>
          )}

          <Button
            size="xl"
            variant="outline"
            className="border-champagne/50 text-ivory hover:bg-white/10 hover:border-champagne w-full sm:w-auto"
            asChild
          >
            <Link href="/plan">
              <Sparkles className="h-5 w-5 mr-1 text-champagne" aria-hidden="true" />
              Use Celebration Designer
            </Link>
          </Button>
        </div>

        <p className="mt-6 text-xs text-champagne/70">
          Personalized planning consultations across Hyderabad &amp; Telangana
        </p>
      </div>
    </section>
  );
}
