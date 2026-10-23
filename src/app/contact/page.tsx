import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import { COMPANY_INFO } from '@haniis/config';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { EnquiryForm } from '@/components/forms/enquiry-form';

export const metadata: Metadata = {
  title: 'Contact Us — Haniis Creations Hyderabad',
  description:
    'Get in touch with Haniis Creations to plan your celebration. Call, WhatsApp or fill out our enquiry form. We respond within 24 hours with a personalised proposal.',
  alternates: { canonical: '/contact' },
};

const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: 'Primary Consultation',
    value: COMPANY_INFO.contact.primaryPhone,
    href: `tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`,
    external: false,
  },
  {
    icon: Phone,
    label: 'Direct Line',
    value: COMPANY_INFO.contact.secondaryPhone,
    href: `tel:${COMPANY_INFO.contact.secondaryPhone.replace(/\s+/g, '')}`,
    external: false,
  },
  {
    icon: Mail,
    label: 'Official Email',
    value: COMPANY_INFO.contact.email,
    href: `mailto:${COMPANY_INFO.contact.email}`,
    external: false,
  },
  {
    icon: MapPin,
    label: 'Office & Studio',
    value: COMPANY_INFO.address.formatted,
    href: null,
    external: false,
  },
  {
    icon: Clock,
    label: 'Consultations',
    value: 'By Appointment (Call or submit enquiry to schedule)',
    href: null,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-surface-muted py-12 sm:py-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact' }]} />
          <div className="mt-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Let&apos;s Plan Your Celebration
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              Share your requirements and we&apos;ll get back to you with a personalised proposal — no pressure, no generic quotes.
            </p>
          </div>
        </div>
      </section>

      {/* Two-column: form + contact details */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

            {/* Form — wider column */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-surface shadow-card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-text-primary mb-6">Send an Enquiry</h2>
                <EnquiryForm />
              </div>
            </div>

            {/* Contact details — narrower column */}
            <div className="lg:col-span-2 space-y-5">
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-5">Get In Touch</h2>
                <div className="space-y-3">
                  {CONTACT_DETAILS.map(({ icon: Icon, label, value, href, external }) => (
                    <div key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-100 text-haniis-700 shrink-0 group-hover:bg-haniis-200 transition-colors">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-text-muted">{label}</p>
                            <p className="text-sm font-semibold text-text-primary">{value}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-100 text-haniis-700 shrink-0">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-text-muted">{label}</p>
                            <p className="text-sm font-semibold text-text-primary">{value}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Company info */}
              <div className="rounded-xl border border-border bg-surface-muted p-5">
                <h3 className="text-sm font-bold text-text-primary mb-2">{COMPANY_INFO.name}</h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-3">
                  {COMPANY_INFO.shortDescription}
                </p>
                <address className="not-italic text-xs text-text-muted leading-relaxed">
                  {COMPANY_INFO.address.formatted}
                </address>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
