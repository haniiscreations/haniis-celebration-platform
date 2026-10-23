import {
  ShieldCheck,
  Users,
  Palette,
  Clock,
  Star,
  HeartHandshake,
} from 'lucide-react';

const WHY_HANIIS = [
  {
    icon: ShieldCheck,
    title: 'End-to-End Assurance',
    description:
      'From the first enquiry to the final send-off, we manage every detail so you can be fully present for your celebration.',
  },
  {
    icon: Palette,
    title: 'In-House Everything',
    description:
      'Decoration, Designer Studio, Makeup, Photography, Entertainment — all under one roof, coordinated by one team.',
  },
  {
    icon: Users,
    title: 'Dedicated Expert Team',
    description:
      'Each celebration gets an assigned team who understands your vision and executes it with precision.',
  },
  {
    icon: Star,
    title: 'Premium Without Compromise',
    description:
      'Beautiful celebrations at every budget level. We never sacrifice quality — we find smart solutions.',
  },
  {
    icon: Clock,
    title: 'Reliable Timeline Coordination',
    description:
      'Structured ceremony schedules and on-ground floor managers to ensure rituals and milestones proceed smoothly.',
  },
  {
    icon: HeartHandshake,
    title: 'Built on Trust & Transparency',
    description:
      'Clear itemized proposals, honest consultations, and complete dedication to your family’s vision without surprise fees.',
  },
];


export function WhyHaniisSection() {
  return (
    <section
      aria-labelledby="why-haniis-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
            The Haniis Difference
          </p>
          <h2
            id="why-haniis-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4"
          >
            Why Families Trust Haniis
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
            We don&apos;t just manage events — we create experiences that your guests will talk about for years.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_HANIIS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col p-6 lg:p-7 rounded-2xl border border-border hover:border-haniis-200 hover:bg-haniis-50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-haniis-100 text-haniis-700 mb-5 transition-colors group-hover:bg-haniis-200">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="text-base font-bold text-text-primary mb-2">
                {title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
