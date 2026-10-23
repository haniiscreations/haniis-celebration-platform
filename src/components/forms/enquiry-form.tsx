'use client';

import { useState } from 'react';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CELEBRATION_TYPES, COMPANY_INFO } from '@haniis/config';
import { cn } from '@/lib/utils';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Full-page enquiry form with complete field set.
 * Posts to /api/enquiries. Mirrors EnquirySchema fields.
 */
export function EnquiryForm() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const customerName = (fd.get('customerName') as string)?.trim();
    const phone = (fd.get('phone') as string)?.trim();
    const eventType = fd.get('eventType') as string;

    const clientErrors: Record<string, string> = {};
    if (!customerName || customerName.length < 2) clientErrors.customerName = 'Please enter your name';
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) clientErrors.phone = 'Enter a valid 10-digit mobile number';
    if (!eventType) clientErrors.eventType = 'Please select an event type';

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    try {
      const payload = {
        customerName,
        phone,
        email: fd.get('email') || undefined,
        whatsapp: fd.get('whatsapp') || undefined,
        eventType,
        location: fd.get('location') || undefined,
        requirements: fd.get('requirements') || undefined,
        selectedServices: [],
        budget: { type: 'unknown' as const },
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        if (res.status === 400 && (json as { fields?: unknown }).fields) {
          setErrors(
            Object.fromEntries(
              Object.entries((json as { fields: Record<string, string[]> }).fields)
                .map(([k, v]) => [k, v[0]])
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

  if (submitState === 'success') {
    return (
      <div className="flex flex-col items-center text-center py-12">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 mb-5">
          <CheckCircle className="h-10 w-10" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-3">Enquiry Submitted!</h2>
        <p className="text-text-secondary max-w-sm mb-6">
          Thank you for reaching out. Our team will contact you within 24 hours with a personalised proposal.
        </p>
        <Button variant="outline" onClick={() => setSubmitState('idle')}>
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Full enquiry form" className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          name="customerName"
          label="Your Name *"
          placeholder="e.g. Priya Reddy"
          autoComplete="name"
          error={errors.customerName}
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          name="email"
          type="email"
          label="Email Address"
          placeholder="optional"
          autoComplete="email"
          error={errors.email}
        />
        <Input
          name="whatsapp"
          type="tel"
          label="WhatsApp Number"
          placeholder="if different from mobile"
          inputMode="numeric"
          maxLength={10}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="eventType" className="block text-sm font-medium text-text-primary">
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
          <option value="" disabled>Select your celebration</option>
          {CELEBRATION_TYPES.map((ct) => (
            <option key={ct.id} value={ct.id}>
              {ct.icon} {ct.name}
            </option>
          ))}
        </select>
        {errors.eventType && (
          <p className="text-xs text-error" role="alert">{errors.eventType}</p>
        )}
      </div>

      <Input
        name="location"
        label="Event Location"
        placeholder="e.g. Hyderabad, Banquet Hall name"
        autoComplete="off"
      />

      <Textarea
        name="requirements"
        label="Tell us about your celebration"
        placeholder="Date, number of guests, services you need, any specific requirements or themes..."
        rows={5}
      />

      {submitState === 'error' && (
        <p className="text-sm text-error" role="alert">
          Something went wrong. Please try again or call our team directly at {COMPANY_INFO.contact.primaryPhone}.
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={submitState === 'submitting'}>
        {submitState === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Enquiry…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Enquiry
          </>
        )}
      </Button>

      <p className="text-xs text-text-muted text-center">
        We&apos;ll respond within 24 hours. Your information is kept private and never shared.
      </p>
    </form>
  );
}
