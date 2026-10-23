import Link from 'next/link';
import { Sparkles, MessageCircle, Palette, CalendarCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const STEPS = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Tell Us About Your Celebration',
    description:
      'Share what you\'re celebrating — the occasion, approximate date, location, and how many guests. Every detail helps us understand your vision.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Explore & Customize',
    description:
      'Browse services, explore package options, and build exactly what you need. Add, remove or adjust anything — it\'s your celebration.',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Request a Proposal',
    description:
      'Submit your requirements. Our team reviews your brief and contacts you with a detailed, transparent quotation — usually within 24 hours.',
  },
  {
    number: '04',
    icon: CalendarCheck,
    title: 'Book & Celebrate',
    description:
      'Confirm your booking with an advance, and hand over to our team. We handle everything from setup to execution so you can truly celebrate.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-20 lg:py-24 bg-haniis-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-haniis-400 mb-3">
            Simple Process
          </p>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-haniis-300 max-w-2xl mx-auto">
            Getting started is easy. You share your vision — we turn it into reality.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-8 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px hidden lg:block"
            style={{
              background:
                'linear-gradient(to right, transparent, rgba(220,107,46,0.4), rgba(220,107,46,0.4), transparent)',
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {STEPS.map(({ number, icon: Icon, title, description }) => (
              <div key={number} className="flex flex-col items-center text-center lg:items-center">
                {/* Step number circle */}
                <div className="relative mb-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-haniis-800 border-2 border-haniis-600">
                    <Icon className="h-7 w-7 text-haniis-400" aria-hidden="true" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-haniis-600 text-[10px] font-bold text-white">
                    {number}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-haniis-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 lg:mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/plan">
              <Sparkles className="h-4 w-4" />
              Start Planning Now
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-haniis-700 text-haniis-300 hover:bg-haniis-800 hover:text-white hover:border-haniis-500"
            asChild
          >
            <Link href="/contact">
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
