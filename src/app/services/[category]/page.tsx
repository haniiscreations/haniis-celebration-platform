import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles, Phone } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, COMPANY_INFO } from '@haniis/config';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((sc) => ({ category: sc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = SERVICE_CATEGORIES.find((sc) => sc.id === category);
  if (!cat) return { title: 'Not Found' };

  return {
    title: `${cat.name} Services in Hyderabad — Haniis Creations`,
    description: `Professional ${cat.name.toLowerCase()} services by Haniis Creations for weddings, birthdays, corporate events and every celebration in Hyderabad. ${cat.description}.`,
    alternates: { canonical: `/services/${category}` },
    openGraph: {
      title: `${cat.name} — Haniis Creations`,
      description: cat.description,
    },
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = SERVICE_CATEGORIES.find((sc) => sc.id === category);
  if (!cat) notFound();

  const services = SERVICES.filter((s) => s.categoryId === cat.id);
  const otherCategories = SERVICE_CATEGORIES.filter((sc) => sc.id !== category);

  const waMessage = encodeURIComponent(
    `Hi Haniis! I'm interested in your ${cat.name} services. Can you share more details?`
  );
  const envWhatsapp = process.env.NEXT_PUBLIC_COMPANY_WHATSAPP?.replace(/[^0-9]/g, '');
  const isWhatsappVerified = Boolean(envWhatsapp && !envWhatsapp.includes('9999999999'));

  return (
    <div>
      {/* Hero */}
      <section className="bg-surface-muted py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Services', href: '/services' },
              { label: cat.name },
            ]}
          />
          <div className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <span className="text-5xl block mb-3" aria-hidden="true">{cat.icon}</span>
              <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
                {cat.name}
              </h1>
              <p className="text-lg text-text-secondary max-w-2xl">
                {cat.description}
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Button asChild>
                <Link href="/plan">
                  <Sparkles className="h-4 w-4" />
                  Plan My Event
                </Link>
              </Button>
              {isWhatsappVerified ? (
                <Button variant="whatsapp" asChild>
                  <a
                    href={`https://wa.me/${envWhatsapp}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire
                  </a>
                </Button>
              ) : (
                <Button variant="outline" asChild>
                  <a href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}>
                    <Phone className="h-4 w-4 mr-1.5" />
                    Call {COMPANY_INFO.contact.primaryPhone}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section
        aria-labelledby="services-list-heading"
        className="py-12 sm:py-16 bg-surface"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="services-list-heading" className="text-xl font-bold text-text-primary mb-8">
            {services.length} {cat.name} Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-xl border border-border bg-surface p-5 hover:border-haniis-200 hover:bg-haniis-50 transition-all"
              >
                <h3 className="text-base font-semibold text-text-primary mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  {service.description}
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/plan">
                    Book This Service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other service categories */}
      <section
        aria-labelledby="other-services-heading"
        className="py-12 sm:py-16 bg-surface-muted border-t border-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="other-services-heading" className="text-lg font-bold text-text-primary mb-5">
            Other Service Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {otherCategories.map((sc) => (
              <Link
                key={sc.id}
                href={`/services/${sc.id}`}
                className="flex flex-col items-center rounded-xl border border-border bg-surface p-4 text-center hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
              >
                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform inline-block" aria-hidden="true">
                  {sc.icon}
                </span>
                <span className="text-xs font-medium text-text-secondary">{sc.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
