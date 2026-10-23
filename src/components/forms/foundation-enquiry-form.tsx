'use client';

import * as React from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function FoundationEnquiryForm() {
  const [submitState, setSubmitState] = React.useState<SubmitState>('idle');
  const [referenceId, setReferenceId] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const customerName = (fd.get('customerName') as string)?.trim();
    const phone = (fd.get('phone') as string)?.trim();
    const email = (fd.get('email') as string)?.trim();
    const interestType = (fd.get('interestType') as string) || 'Volunteer';
    const preferredContact = (fd.get('preferredContact') as string) || 'phone';
    const requirements = (fd.get('requirements') as string)?.trim();
    const privacyConsent = fd.get('privacyConsent') === 'on';
    const honeypot = (fd.get('website_hp') as string)?.trim();

    const clientErrors: Record<string, string> = {};
    if (!customerName || customerName.length < 2) {
      clientErrors.customerName = 'Please enter your full name (minimum 2 characters)';
    }
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
      clientErrors.phone = 'Please enter a valid 10-digit Indian phone number';
    }
    if (!privacyConsent) {
      clientErrors.privacyConsent = 'Please agree to the privacy policy to submit your enquiry';
    }

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setErrorMessage(null);
    setSubmitState('submitting');

    try {
      const payload = {
        customerName,
        phone,
        email: email || undefined,
        eventType: `Foundation: ${interestType}`,
        location: 'Hyderabad',
        enquiryType: 'foundation' as const,
        preferredContact: preferredContact as 'phone' | 'whatsapp' | 'email',
        requirements: requirements || `Interest in ${interestType}`,
        privacyConsent: true,
        selectedServices: ['foundation-outreach'],
        website_hp: honeypot || undefined,
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry. Please try again.');
      }

      setReferenceId(data.enquiryId || 'HAN-FDN-RECEIVED');
      setSubmitState('success');
      form.reset();
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong. Please reach out directly at haniiscreationspvtltd@gmail.com');
      setSubmitState('error');
    }
  }

  if (submitState === 'success') {
    return (
      <div className="rounded-2xl border border-foundation-green/30 bg-foundation-ivory p-8 text-center space-y-4">
        <div className="h-12 w-12 rounded-full bg-foundation-green/10 text-foundation-green mx-auto flex items-center justify-center">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-serif font-bold text-foundation-text">
            Thank You for Connecting with Haniis Foundation
          </h3>
          <p className="text-xs text-foundation-text/80">
            Your inquiry has been registered with reference identifier:
          </p>
          <div className="inline-block rounded-md bg-white border border-foundation-border px-3 py-1 text-sm font-mono font-bold text-foundation-green">
            {referenceId}
          </div>
        </div>
        <p className="text-xs text-foundation-text/75 max-w-md mx-auto leading-relaxed">
          Our foundation coordination team will review your message and contact you within 48 business hours to discuss participation or programme details.
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSubmitState('idle')}
            className="border-foundation-green text-foundation-green hover:bg-foundation-green-light"
          >
            Submit Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field (hidden from genuine users) */}
      <input
        type="text"
        name="website_hp"
        tabIndex={-1}
        autoComplete="off"
        className="sr-only opacity-0 absolute -z-10"
        aria-hidden="true"
      />

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fdn-customerName" className="block text-xs font-semibold text-foundation-text mb-1">
            Full Name <span className="text-red-600">*</span>
          </label>
          <Input
            id="fdn-customerName"
            name="customerName"
            placeholder="e.g. Ananya Rao"
            className="border-foundation-border focus-visible:ring-foundation-green"
            required
          />
          {errors.customerName && (
            <p className="text-[11px] text-red-600 mt-1">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label htmlFor="fdn-phone" className="block text-xs font-semibold text-foundation-text mb-1">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <Input
            id="fdn-phone"
            name="phone"
            type="tel"
            placeholder="10-digit mobile number"
            className="border-foundation-border focus-visible:ring-foundation-green"
            required
          />
          {errors.phone && (
            <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Email & Interest Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fdn-email" className="block text-xs font-semibold text-foundation-text mb-1">
            Email Address (Optional)
          </label>
          <Input
            id="fdn-email"
            name="email"
            type="email"
            placeholder="name@example.com"
            className="border-foundation-border focus-visible:ring-foundation-green"
          />
        </div>

        <div>
          <label htmlFor="fdn-interestType" className="block text-xs font-semibold text-foundation-text mb-1">
            How would you like to participate? <span className="text-red-600">*</span>
          </label>
          <select
            id="fdn-interestType"
            name="interestType"
            defaultValue="Volunteer"
            className="w-full h-11 px-3 rounded-lg border border-foundation-border bg-white text-xs font-medium text-foundation-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundation-green"
          >
            <option value="Volunteer">Volunteer / Mentor Skills</option>
            <option value="Vocational Tailoring Enquiry">Inquire about Tailoring Classes</option>
            <option value="Beauty Workshop Enquiry">Inquire about Beauty Workshops</option>
            <option value="Institutional Partnership">Institutional / NGO Partnership</option>
            <option value="General Information">General Foundation Information</option>
          </select>
        </div>
      </div>

      {/* Preferred Contact Method */}
      <div>
        <label className="block text-xs font-semibold text-foundation-text mb-1.5">
          Preferred Contact Method
        </label>
        <div className="flex gap-4">
          {[
            { value: 'phone', label: 'Phone Call' },
            { value: 'whatsapp', label: 'WhatsApp' },
            { value: 'email', label: 'Email' },
          ].map((item) => (
            <label key={item.value} className="flex items-center gap-1.5 text-xs text-foundation-text cursor-pointer">
              <input
                type="radio"
                name="preferredContact"
                value={item.value}
                defaultChecked={item.value === 'phone'}
                className="text-foundation-green focus:ring-foundation-green"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Message / Background Notes */}
      <div>
        <label htmlFor="fdn-requirements" className="block text-xs font-semibold text-foundation-text mb-1">
          Tell us more about your background or inquiry
        </label>
        <Textarea
          id="fdn-requirements"
          name="requirements"
          rows={3}
          placeholder="Share your skills, organization, or questions about active programmes..."
          className="border-foundation-border focus-visible:ring-foundation-green text-xs"
        />
      </div>

      {/* Privacy Consent Checkbox */}
      <div className="flex items-start gap-2 pt-1">
        <input
          id="fdn-privacyConsent"
          name="privacyConsent"
          type="checkbox"
          defaultChecked
          className="mt-1 rounded border-foundation-border text-foundation-green focus:ring-foundation-green"
          required
        />
        <label htmlFor="fdn-privacyConsent" className="text-[11px] text-foundation-text/80 leading-relaxed cursor-pointer">
          I consent to Haniis Foundation storing my contact details solely to respond to this community inquiry in accordance with privacy guidelines.
        </label>
      </div>
      {errors.privacyConsent && (
        <p className="text-[11px] text-red-600">{errors.privacyConsent}</p>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={submitState === 'submitting'}
        className="w-full bg-foundation-green hover:bg-foundation-green-dark text-white font-semibold shadow-sm h-11"
      >
        {submitState === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4 mr-2" />
            <span>Send Foundation Inquiry</span>
          </>
        )}
      </Button>
    </form>
  );
}
