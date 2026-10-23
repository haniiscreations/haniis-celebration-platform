'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FAQ {
  question: string;
  answer: string;
}

const FAQS: FAQ[] = [
  {
    question: 'What types of celebrations does Haniis handle?',
    answer:
      'Haniis handles a wide range of celebrations — weddings, engagements, receptions, birthdays, baby showers, housewarmings, anniversaries, corporate events, school/college events, festivals, religious events, private parties, and completely custom occasions.',
  },
  {
    question: 'How do I get a quote for my event?',
    answer:
      'You can start by using our Celebration Designer to share your requirements — occasion type, date, location, guest count, and services you\'re interested in. Our team will review your brief and send you a detailed, transparent quotation within 24 hours.',
  },
  {
    question: 'Do I need to know my budget upfront?',
    answer:
      'Not at all. We work with customers at every stage of planning. You can share an exact amount, a rough range, or simply tell us you\'re not sure yet — and we\'ll help you understand what\'s possible at different investment levels. We never assume or anchor your budget.',
  },
  {
    question: 'Can I customize a package?',
    answer:
      'Absolutely. All our packages are fully customizable. You can start with a pre-designed package and adjust the services, or build a completely bespoke celebration from scratch using our Custom Package Builder.',
  },
  {
    question: 'How far in advance should I book?',
    answer:
      'For weddings and large events, we recommend at minimum 2–3 months in advance. For smaller celebrations, 2–4 weeks is usually sufficient. However, we always try to accommodate last-minute bookings depending on availability.',
  },
  {
    question: 'Does Haniis operate outside Hyderabad?',
    answer:
      'Our primary service area is Hyderabad, Secunderabad, and surrounding areas in Telangana. We also serve select cities in Andhra Pradesh including Vijayawada and Visakhapatnam. Contact us to discuss your specific location.',
  },
  {
    question: 'What services does Haniis provide in-house?',
    answer:
      'Haniis has in-house capabilities for event management, decoration, designer studio (bridal and occasion wear), makeup and beauty, photography, and entertainment. We also coordinate catering, invitations, return gifts, and other specialized services.',
  },
  {
    question: 'How does payment work?',
    answer:
      'We typically work with an advance payment on confirmation, with the balance due before or on the event day. Our team will discuss the payment schedule as part of your quotation. We accept cash, UPI, bank transfer, and card payments.',
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQ; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-border last:border-0">
      <button
        type="button"
        className="flex w-full items-start justify-between py-5 text-left gap-4"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="text-sm sm:text-base font-semibold text-text-primary">
          {faq.question}
        </span>
        <ChevronDown
          className={cn(
            'h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 mt-0.5',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <div
        className={cn(
          'overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        )}
      >
        <p className="text-sm text-text-secondary leading-relaxed pr-8">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
            Common Questions
          </p>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary"
          >
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ accordion */}
        <div className="rounded-2xl border border-border bg-surface divide-y divide-border overflow-hidden px-6">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
