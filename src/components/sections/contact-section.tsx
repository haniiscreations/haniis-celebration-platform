'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CELEBRATION_TYPES, COMPANY_INFO } from '@haniis/config';
import { cn } from '@/lib/utils';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = (data.get('name') as string)?.trim();
    const phone = (data.get('phone') as string)?.trim();
    const eventType = (data.get('eventType') as string)?.trim();

    // Client-side validation
    const newErrors: Record<string, string> = {};
    if (!name || name.length < 2) newErrors.name = 'Please enter your name';
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) newErrors.phone = 'Enter a valid 10-digit mobile number';
    if (!eventType) newErrors.eventType = 'Please select an event type';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          phone,
          email: data.get('email') || undefined,
          eventType,
          requirements: data.get('requirements') || undefined,
          selectedServices: [],
          budget: { type: 'unknown' },
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        if (res.status === 400 && json.fields) {
          setErrors(
            Object.fromEntries(
              Object.entries(json.fields as Record<string, string[]>)
                .map(([k, v]) => [k, (v as string[])[0]])
                .filter((entry): entry is [string, string] => entry[1] !== undefined)
            )
          );
          setSubmitState('idle');
          return;
        }
        throw new Error((json as { error?: string }).error || 'Submission failed');
      }
      setSubmitState('success');
      form.reset();
    } catch {
      setSubmitState('error');
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24 bg-surface-muted"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left — contact information */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-haniis-600 mb-3">
              Let&apos;s Talk
            </p>
            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-5"
            >
              Start Planning Your Celebration
            </h2>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8">
              Share your requirements and we&apos;ll get back to you with a personalised proposal. No pressure, no generic quotes.
            </p>

            {/* Contact details */}
            <div className="space-y-4 mb-8">
              <a
                href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-100 text-haniis-700 shrink-0 group-hover:bg-haniis-200 transition-colors">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-muted">Primary Consultation</p>
                  <p className="text-sm font-semibold text-text-primary">
                    {COMPANY_INFO.contact.primaryPhone}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${COMPANY_INFO.contact.secondaryPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-100 text-haniis-700 shrink-0 group-hover:bg-haniis-200 transition-colors">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-muted">Direct Line</p>
                  <p className="text-sm font-semibold text-text-primary">
                    {COMPANY_INFO.contact.secondaryPhone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-haniis-300 hover:bg-haniis-50 transition-all group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-100 text-haniis-700 shrink-0 group-hover:bg-haniis-200 transition-colors">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-muted">Official Email</p>
                  <p className="text-sm font-semibold text-text-primary">
                    {COMPANY_INFO.contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-100 text-haniis-700 shrink-0 mt-0.5">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-text-muted">Office &amp; Studio</p>
                  <p className="text-sm font-semibold text-text-primary leading-snug">
                    {COMPANY_INFO.address.formatted}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-text-muted">
              Prefer a detailed planning session?{' '}
              <Link href="/plan" className="text-haniis-600 font-semibold hover:underline">
                Use the Celebration Designer →
              </Link>
            </p>
          </div>

          {/* Right — enquiry form */}
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card">
            {submitState === 'success' ? (
              <div className="text-center py-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 mx-auto mb-4">
                  <Send className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Enquiry Received!</h3>
                <p className="text-sm text-text-secondary mb-6">
                  Thank you for reaching out. Our team will contact you within 24 hours with a personalised proposal.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitState('idle')}
                >
                  Send Another Enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Enquiry form">
                <h3 className="text-xl font-bold text-text-primary mb-6">
                  Quick Enquiry
                </h3>

                <div className="space-y-4">
                  <Input
                    name="name"
                    label="Your Name *"
                    placeholder="e.g. Priya Reddy"
                    autoComplete="name"
                    error={errors.name}
                    required
                  />

                  <Input
                    name="phone"
                    type="tel"
                    label="Mobile Number *"
                    placeholder="10-digit mobile number"
                    autoComplete="tel"
                    inputMode="numeric"
                    maxLength={10}
                    error={errors.phone}
                    required
                  />

                  <Input
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="optional"
                    autoComplete="email"
                    error={errors.email}
                  />

                  <div className="space-y-1.5">
                    <label
                      htmlFor="eventType"
                      className="block text-sm font-medium text-text-primary"
                    >
                      Celebration Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      className={cn(
                        'flex h-11 w-full rounded-lg border border-border bg-surface px-4 py-2 text-sm text-text-primary transition-colors',
                        'focus:outline-none focus:ring-2 focus:ring-haniis-500 focus:border-haniis-500',
                        errors.eventType && 'border-error focus:ring-error'
                      )}
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select your celebration
                      </option>
                      {CELEBRATION_TYPES.map((ct) => (
                        <option key={ct.id} value={ct.id}>
                          {ct.icon} {ct.name}
                        </option>
                      ))}
                    </select>
                    {errors.eventType && (
                      <p className="text-xs text-error" role="alert">
                        {errors.eventType}
                      </p>
                    )}
                  </div>

                  <Textarea
                    name="requirements"
                    label="Tell us about your celebration"
                    placeholder="Event date, number of guests, any specific requirements..."
                    rows={3}
                  />

                  {submitState === 'error' && (
                    <p className="text-sm text-error" role="alert">
                      Something went wrong. Please try again or WhatsApp us directly.
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={submitState === 'submitting'}
                  >
                    {submitState === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Enquiry
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-text-muted text-center">
                    We&apos;ll respond within 24 hours. Your information is kept private.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
