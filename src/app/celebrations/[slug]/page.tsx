import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, MessageCircle, Phone } from 'lucide-react';
import { CELEBRATION_TYPES, SERVICE_CATEGORIES, SERVICES, COMPANY_INFO } from '@haniis/config';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Breadcrumb } from '@/components/ui/breadcrumb';

/* ─── Static params ─── */

export function generateStaticParams() {
  return CELEBRATION_TYPES.map((ct) => ({ slug: ct.id }));
}

/* ─── Metadata ─── */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const celebration = CELEBRATION_TYPES.find((ct) => ct.id === slug);
  if (!celebration) return { title: 'Not Found' };

  return {
    title: `${celebration.name} Planning & Services in Hyderabad`,
    description: `Plan your perfect ${celebration.name.toLowerCase()} with Haniis Creations. Expert decoration, photography, entertainment, and complete event management in Hyderabad, Telangana.`,
    keywords: [
      `${celebration.name} planner Hyderabad`,
      `${celebration.name} decoration Hyderabad`,
      ...celebration.keywords.map((k) => `${k} Hyderabad`),
    ],
    openGraph: {
      title: `${celebration.name} Planning — Haniis Creations`,
      description: celebration.description,
    },
    alternates: { canonical: `/celebrations/${slug}` },
  };
}

/* ─── Page ─── */

export default async function CelebrationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const celebration = CELEBRATION_TYPES.find((ct) => ct.id === slug);
  if (!celebration) notFound();

  const featuredServices = SERVICES.filter((service) =>
    celebration.serviceIds.includes(service.id)
  );
  const featuredCategories = SERVICE_CATEGORIES.map((category) => ({
    ...category,
    services: featuredServices.filter((service) => service.categoryId === category.id),
  })).filter((category) => category.services.length > 0);

  const envWhatsapp = process.env.NEXT_PUBLIC_COMPANY_WHATSAPP?.replace(/[^0-9]/g, '');
  const isWhatsappVerified = Boolean(envWhatsapp && !envWhatsapp.includes('9999999999'));
  const waMessage = encodeURIComponent(
    `Hi Haniis! I want to plan a ${celebration.name}. Can you help me?`
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#351820] py-14 sm:py-20">
        <Image
          src={celebration.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="z-0 object-cover opacity-30"
          aria-hidden="true"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#351820] via-[#351820]/95 to-[#351820]/55" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            className="!text-white/80 [&_span[aria-current=page]]:!text-white [&_a:hover]:!text-white"
            items={[
              { label: 'Celebrations', href: '/celebrations' },
              { label: celebration.name },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <span className="text-5xl mb-4 block" aria-hidden="true">
              {celebration.icon}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {celebration.name} Planning &amp; Services
            </h1>
            <p className="text-lg text-[#F7EFE1] mb-8 leading-relaxed">
              {celebration.description}. Explore {featuredServices.slice(0, 3).map((service) => service.name.toLowerCase()).join(', ')} and more, thoughtfully planned around your occasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" asChild>
                <Link href={`/plan?type=${celebration.id}`}>
                  <Sparkles className="h-4 w-4" />
                  Plan My {celebration.name}
                </Link>
              </Button>
              {isWhatsappVerified ? (
                <Button
                  size="lg"
                  variant="whatsapp"
                  asChild
                >
                  <a
                    href={`https://wa.me/${envWhatsapp}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
              ) : (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                  asChild
                >
                  <a href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}>
                    <Phone className="h-4 w-4" />
                    Call {COMPANY_INFO.contact.primaryPhone}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services selected for this celebration */}
      <section
        aria-labelledby="services-heading"
        className="py-14 sm:py-20 bg-surface-muted"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 id="services-heading" className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
              Services for Your {celebration.name}
            </h2>
            <p className="text-text-secondary">
              Every service you need, coordinated by one expert team.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {featuredCategories.map((category) => (
                <Card key={category.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-2xl" aria-hidden="true">{category.icon}</span>
                      <CardTitle>{category.name}</CardTitle>
                    </div>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-1.5 mb-4">
                      {category.services.map((service) => (
                        <li key={service.id} className="flex items-center gap-2 text-sm text-text-secondary">
                          <span className="h-1.5 w-1.5 rounded-full bg-haniis-400 shrink-0" aria-hidden="true" />
                          {service.name}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${category.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-haniis-600 hover:text-haniis-700 group"
                    >
                      View all {category.name} services
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-12 bg-haniis-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Plan Your {celebration.name}?
          </h2>
          <p className="text-haniis-100 mb-6">
            Get a personalised proposal within 24 hours — no pressure, no generic quotes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href={`/plan?type=${celebration.id}`}>
                <Sparkles className="h-4 w-4" />
                Start Planning
              </Link>
            </Button>
            <Button size="lg"
              className="bg-white/10 border border-white/30 text-white hover:bg-white/20"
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

    </div>
  );
}
