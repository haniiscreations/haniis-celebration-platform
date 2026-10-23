import { ShieldCheck, Palette, HeartHandshake, FileCheck, Sparkles, Award } from 'lucide-react';
import { FEATURE_FLAGS } from '@haniis/config';

/**
 * Client Experience & Standards Section.
 * Replaces fabricated placeholder reviews with genuine business commitments and service guarantees,
 * strictly abiding by Rule 9 (zero fabricated testimonials).
 */

interface ServiceCommitment {
  icon: typeof ShieldCheck;
  title: string;
  focus: string;
  description: string;
}

const COMMITMENTS: ServiceCommitment[] = [
  {
    icon: ShieldCheck,
    title: 'Dedicated Lead Coordinator',
    focus: 'Single Point of Contact',
    description:
      'From the moment your blueprint is finalized, an experienced coordinator oversees every timeline, vendor sync, and on-ground detail.',
  },
  {
    icon: Palette,
    title: 'Bespoke Celebration Styling',
    focus: 'Tailored Heritage Craft',
    description:
      'No cookie-cutter stages or generic setups. We design custom mandaps, floral concepts, and festive themes aligned with your family traditions.',
  },
  {
    icon: FileCheck,
    title: 'Transparent Itemized Estimates',
    focus: 'Clear Budget Assurance',
    description:
      'Detailed proposals with transparent cost structures. You know exactly what is included at every step with zero hidden markups.',
  },
  ...(FEATURE_FLAGS.ENABLE_FOUNDATION
    ? [
        {
          icon: HeartHandshake,
          title: 'Empowering Community Impact',
          focus: 'Purpose-Driven Craft',
          description:
            'Every celebration supports vocational tailoring, beauty artistry, and economic self-reliance programs led by Haniis Foundation.',
        },
      ]
    : [
        {
          icon: Award,
          title: 'Flawless Day-of Execution',
          focus: 'On-Time Precision',
          description:
            'Our team coordinates setup, ceremonies, sound, and lighting on ground so you and your guests enjoy an effortless, magical celebration.',
        },
      ]),
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="commitments-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface border-b border-champagne/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-champagne-dark/40 bg-champagne-light/70 px-3.5 py-1 text-xs font-bold text-burgundy tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
            The Haniis Standard
          </div>
          <h2
            id="commitments-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-espresso tracking-tight"
          >
            Our Service Commitment to Every Family
          </h2>
          <p className="text-base sm:text-lg text-espresso-muted max-w-2xl mx-auto leading-relaxed">
            Every celebration entrusted to Haniis Creations is managed with dedicated coordination, transparent communication, and meticulous craftsmanship.
          </p>
        </div>

        {/* Commitment cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {COMMITMENTS.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="flex flex-col rounded-2xl border border-champagne/50 bg-white p-6 shadow-subtle hover:border-burgundy/40 hover:shadow-card transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-champagne-light text-burgundy mb-4 shrink-0 border border-champagne/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider text-burgundy mb-1">
                  {c.focus}
                </span>

                <h3 className="text-base font-serif font-bold text-espresso mb-2">
                  {c.title}
                </h3>

                <p className="text-xs text-espresso-muted leading-relaxed flex-1">
                  {c.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-espresso-muted/70 text-center max-w-xl mx-auto">
          Verified client testimonials and celebration case studies are published with family consent following seasonal event completions. Inquire directly to review recent showcase portfolios.
        </p>
      </div>
    </section>
  );
}
