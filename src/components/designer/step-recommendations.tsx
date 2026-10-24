'use client';

import * as React from 'react';
import {
  CelebrationBlueprint,
  BudgetInput,
  formatBudget,
  formatCurrency,
  formatGuestCount,
  formatDate,
} from '@haniis/core';
import { RecommendationOutput, VisualRecommendation, ServiceRecommendation } from '@haniis/services';
import { CELEBRATION_TYPES, SERVICES, COMPANY_INFO, CelebrationPackage, recommendPackageForRequest } from '@haniis/config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles,
  CheckCircle2,
  Send,
  Loader2,
  MessageCircle,
  Calendar,
  MapPin,
  Users,
  Wallet,
  Check,
  ChevronRight,
  Share2,
  HeartHandshake,
  Phone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepRecommendationsProps {
  blueprint: CelebrationBlueprint;
  recommendations: RecommendationOutput;
  selectedServices: string[];
  selectedPackage?: CelebrationPackage;
  onSelectPackage?: (pkg: CelebrationPackage) => void;
  onToggleRecommendedService: (serviceId: string) => void;
  onRestart: () => void;
}

export function StepRecommendations({
  blueprint,
  recommendations,
  selectedServices,
  selectedPackage,
  onSelectPackage,
  onToggleRecommendedService,
  onRestart,
}: StepRecommendationsProps) {
  // Contact/Lead submission form state
  const [customerName, setCustomerName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [whatsapp, setWhatsapp] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submittedEnquiryId, setSubmittedEnquiryId] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [generalError, setGeneralError] = React.useState<string | null>(null);

  const recommendedPackageResult = React.useMemo(() => {
    const budgetMax =
      blueprint.budget?.type === 'exact'
        ? blueprint.budget.amount
        : blueprint.budget?.type === 'approximate'
        ? blueprint.budget.amount
        : blueprint.budget?.type === 'range'
        ? blueprint.budget.max
        : null;

    return recommendPackageForRequest({
      occasion: blueprint.celebrationType,
      budgetAmount: budgetMax,
      guestCount: blueprint.guestCount,
    });
  }, [blueprint.celebrationType, blueprint.budget, blueprint.guestCount]);

  const celebration = CELEBRATION_TYPES.find(
    (ct) => ct.id === blueprint.celebrationType
  );

  const celebrationName = celebration?.name || blueprint.celebrationType;
  const celebrationIcon = celebration?.icon || '🎉';

  // Verified WhatsApp check — uses NEXT_PUBLIC_COMPANY_WHATSAPP or company configuration
  const rawWa =
    process.env.NEXT_PUBLIC_COMPANY_WHATSAPP ||
    COMPANY_INFO.contact.whatsapp ||
    COMPANY_INFO.contact.primaryPhone;
  const envWa = rawWa ? rawWa.replace(/[^0-9]/g, '') : '';
  const isWaVerified = Boolean(
    envWa && envWa.length >= 10 && !envWa.includes('9999999999') && !envWa.includes('0000000000')
  );
  const waNumber = isWaVerified ? (envWa.length === 10 ? `91${envWa}` : envWa) : '';

  const waSummary = encodeURIComponent(
    `*Haniis Celebration Blueprint*\n` +
      `Occasion: ${celebrationName}\n` +
      `Date: ${blueprint.date ? formatDate(blueprint.date) : 'Flexible'}\n` +
      `Location: ${blueprint.location || 'Hyderabad'}\n` +
      `Guests: ${blueprint.guestCount ? formatGuestCount(blueprint.guestCount) : 'Not specified'}\n` +
      `Budget: ${formatBudget(blueprint.budget)}\n` +
      `Selected Services: ${blueprint.selectedServices.length} items\n\n` +
      `Hi Haniis Team, I just generated this blueprint on your planner and would like to get a proposal!`
  );

  const handleSubmitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();

    const clientErrors: Record<string, string> = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      clientErrors.customerName = 'Please enter your full name';
    }
    if (!phone.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      clientErrors.phone = 'Please enter a valid 10-digit mobile number';
    }

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setGeneralError(null);
    setIsSubmitting(true);

    try {
      const activePkg = selectedPackage;
      const payload = {
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        whatsapp: whatsapp.trim() || undefined,
        eventType: blueprint.celebrationType,
        eventDate: blueprint.date || undefined,
        location: blueprint.location || undefined,
        guestCount: blueprint.guestCount || undefined,
        budget: blueprint.budget,
        selectedServices,
        packageId: activePkg?.id || blueprint.packageId || undefined,
        packageName: activePkg?.name || blueprint.packageName || undefined,
        packageStartingPrice: activePkg?.startingPrice || blueprint.packageStartingPrice || undefined,
        requirements: blueprint.additionalRequirements || undefined,
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        if (res.status === 400 && json.fields) {
          setErrors(
            Object.fromEntries(
              Object.entries(json.fields as Record<string, string[]>)
                .map(([k, v]) => [k, v[0]])
                .filter((entry): entry is [string, string] => entry[1] !== undefined)
            )
          );
          return;
        }
        throw new Error(json.error || 'Failed to submit enquiry');
      }

      setSubmittedEnquiryId(json.enquiryId || 'HAN-CONFIRMED');
    } catch (err: any) {
      setGeneralError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Success Banner if already submitted */}
      {submittedEnquiryId && (
        <div className="rounded-2xl border-2 border-green-500 bg-green-50 p-6 sm:p-8 text-center space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 mx-auto">
            <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-green-700">
              Proposal Request Received
            </span>
            <h2 className="text-2xl font-bold text-text-primary mt-1">
              Your Blueprint is in Expert Hands!
            </h2>
            <p className="text-sm text-text-secondary mt-2 max-w-md mx-auto">
              Reference ID:{' '}
              <span className="font-mono font-bold text-text-primary bg-white px-2 py-0.5 rounded border border-green-200">
                {submittedEnquiryId}
              </span>
            </p>
            <p className="text-xs text-text-muted mt-2">
              Our event management team will review your blueprint and contact you within 24 hours with a comprehensive quotation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {isWaVerified ? (
              <Button variant="whatsapp" asChild>
                <a
                  href={`https://wa.me/${waNumber}?text=${waSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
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
            <Button variant="outline" onClick={onRestart}>
              Plan Another Celebration
            </Button>
          </div>
        </div>
      )}

      {/* Blueprint Header */}
      <div className="rounded-2xl bg-gradient-to-br from-haniis-950 via-haniis-900 to-haniis-800 text-white p-6 sm:p-8 relative overflow-hidden shadow-card">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-haniis-300 backdrop-blur-sm mb-4">
            <Sparkles className="h-3.5 w-3.5 text-haniis-400" aria-hidden="true" />
            <span>Personalized Celebration Blueprint</span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl" aria-hidden="true">
              {celebrationIcon}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">{celebrationName}</h2>
          </div>

          <p className="text-sm text-haniis-200 leading-relaxed mt-2">
            Curated using the Haniis Multi-Dimensional Recommendation Engine based on your scale, preferences, and service scope.
          </p>
        </div>

        {/* Blueprint Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-4 w-4 text-haniis-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white/60 text-[10px]">Date</p>
              <p className="font-semibold text-white">
                {blueprint.date ? formatDate(blueprint.date) : 'Flexible'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-haniis-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white/60 text-[10px]">Location</p>
              <p className="font-semibold text-white">{blueprint.location || 'Hyderabad'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Users className="h-4 w-4 text-haniis-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white/60 text-[10px]">Guests</p>
              <p className="font-semibold text-white">
                {blueprint.guestCount ? `~${formatGuestCount(blueprint.guestCount)}` : 'Flexible'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Wallet className="h-4 w-4 text-haniis-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-white/60 text-[10px]">Budget Model</p>
              <p className="font-semibold text-white">{formatBudget(blueprint.budget)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Package Card (Selected or AI-Recommended) */}
      {selectedPackage ? (
        <div className="rounded-2xl border-2 border-[#C8A25D] bg-[#FDFBF6] p-6 sm:p-8 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E5DDCF] pb-4 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3028] px-3 py-0.5 text-xs font-semibold text-[#F6F3EA] mb-2">
                <Sparkles className="h-3 w-3 text-[#C8A25D]" aria-hidden="true" />
                <span>Selected Foundation Package</span>
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#0B3028]">
                {selectedPackage.name}
              </h3>
              <p className="text-xs text-[#5F7C73] mt-0.5">
                {selectedPackage.positioning}
              </p>
            </div>
            <div className="sm:text-right">
              <span className="text-xs font-medium text-[#5F7C73] uppercase tracking-wider block">
                Starting at
              </span>
              <span className="text-3xl font-extrabold text-[#0B3028] font-serif">
                {selectedPackage.priceFormatted}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#25382E] leading-relaxed mb-4">
            {selectedPackage.description}
          </p>

          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3028] mb-2.5">
              Included In Base Scope:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#25382E]">
              {selectedPackage.inclusions.map((inc: string) => (
                <div key={inc} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-[#0B3028]/10 text-[#0B3028] font-bold text-xs shrink-0"
                  >
                    ✓
                  </span>
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#5F7C73] italic">
            *Starting prices, not guaranteed final quotes. Final quotes depend on guest count, venue logistics, date, and bespoke customizations.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-[#0B3028]/20 bg-[#FDFBF6] p-6 sm:p-8 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E5DDCF] pb-4 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3028] px-3 py-0.5 text-xs font-semibold text-[#F6F3EA] mb-2">
                <Sparkles className="h-3 w-3 text-[#C8A25D]" aria-hidden="true" />
                <span>Planner Model Recommendation</span>
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#0B3028]">
                Recommended Match: {recommendedPackageResult.package.name}
              </h3>
              <p className="text-xs text-[#5F7C73] mt-0.5">
                {recommendedPackageResult.package.positioning}
              </p>
            </div>
            <div className="sm:text-right">
              <span className="text-xs font-medium text-[#5F7C73] uppercase tracking-wider block">
                Starting at
              </span>
              <span className="text-3xl font-extrabold text-[#0B3028] font-serif">
                {recommendedPackageResult.package.priceFormatted}
              </span>
            </div>
          </div>

          <div className="bg-[#F6F3EA] rounded-xl p-3.5 mb-4 text-xs text-[#0B3028] leading-relaxed border border-[#E5DDCF]">
            <strong>Why our model recommends this tier:</strong> {recommendedPackageResult.rationale}
          </div>

          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3028] mb-2.5">
              Standard Inclusions:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#25382E]">
              {recommendedPackageResult.package.inclusions.map((inc: string) => (
                <div key={inc} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-[#0B3028]/10 text-[#0B3028] font-bold text-xs shrink-0"
                  >
                    ✓
                  </span>
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          {onSelectPackage && (
            <div className="pt-2 border-t border-[#E5DDCF]">
              <button
                type="button"
                onClick={() => onSelectPackage(recommendedPackageResult.package)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B3028] hover:bg-[#134439] text-[#F6F3EA] px-4 py-2 text-xs font-semibold transition-all shadow-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C8A25D]" />
                <span>Adopt {recommendedPackageResult.package.name}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Investment Estimation Callout (if budget calculated) */}
      {recommendations.estimatedInvestment && (
        <div className="rounded-xl border border-haniis-200 bg-haniis-50/80 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-haniis-600 text-white shrink-0">
              <Wallet className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-haniis-800 uppercase tracking-wider">
                Estimated Investment Range
              </p>
              <p className="text-base sm:text-lg font-bold text-text-primary">
                {formatCurrency(recommendations.estimatedInvestment.min)} –{' '}
                {formatCurrency(recommendations.estimatedInvestment.max)}
              </p>
            </div>
          </div>
          <p className="text-xs text-text-muted max-w-xs text-left sm:text-right">
            *Preliminary estimate for planning. Final quotes are confirmed after itemized service scope.
          </p>
        </div>
      )}

      {/* Recommended Services Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-text-primary">
              Recommended Services for {celebrationName}
            </h3>
            <p className="text-xs text-text-secondary">
              High-affinity services scored by our multi-factor recommendation engine.
            </p>
          </div>
          <Badge variant="accent">Curated Match</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {recommendations.services.map((rec: ServiceRecommendation) => {
            const isSelected = selectedServices.includes(rec.service.id);

            return (
              <div
                key={rec.service.id}
                className={cn(
                  'flex flex-col justify-between rounded-xl border p-4 transition-all duration-200',
                  isSelected
                    ? 'border-haniis-600 bg-haniis-50/60 shadow-sm'
                    : 'border-border bg-surface hover:border-haniis-300'
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-text-primary">
                      {rec.service.name}
                    </h4>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                      {Math.round(rec.confidence * 100)}% Fit
                    </span>
                  </div>

                  <p className="text-xs text-text-secondary leading-snug mb-2">
                    {rec.service.description}
                  </p>

                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[10px] font-medium text-text-muted bg-surface-muted px-2 py-0.5 rounded border border-border">
                      Quotation Required
                    </span>
                  </div>

                  <p className="text-[11px] text-haniis-700 italic mb-3">
                    &ldquo;{rec.reasons?.[0] || 'Curated recommendation for your celebration.'}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleRecommendedService(rec.service.id)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 w-full rounded-lg py-1.5 px-3 text-xs font-semibold transition-colors',
                    isSelected
                      ? 'bg-haniis-600 text-white'
                      : 'border border-border bg-surface text-text-primary hover:border-haniis-300'
                  )}
                >
                  {isSelected ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Included in Scope
                    </>
                  ) : (
                    <>
                      <span>+ Add to My Blueprint</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Inspiration Matches */}
      {recommendations.visuals.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-border">
          <div>
            <h3 className="text-lg font-bold text-text-primary">
              Concept &amp; Visual Inspiration Matches
            </h3>
            <p className="text-xs text-text-secondary">
              Theme treatments scored for relevance, context fit, and stylistic variety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.visuals.map((visualRec: VisualRecommendation) => {
              const { asset, score, reason } = visualRec;
              const overallPercent = Math.round(score.overall * 100);

              return (
                <div
                  key={asset.id}
                  className="rounded-xl border border-border bg-surface overflow-hidden shadow-subtle flex flex-col group"
                >
                  {/* Real imagery from asset.url */}
                  <div className="h-44 w-full relative overflow-hidden bg-surface-muted">
                    <img
                      src={asset.url || '/images/services/event-management.jpg'}
                      alt={`${asset.sceneType} celebration concept`}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-haniis-200">
                        {asset.sceneType} Concept
                      </p>
                      <p className="text-sm font-bold capitalize mt-0.5 truncate">
                        {asset.style.join(' • ')}
                      </p>
                    </div>

                    <div className="absolute top-2.5 right-2.5">
                      <span className="text-[10px] font-bold bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full text-white border border-white/20">
                        {overallPercent}% Match
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {asset.visualTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-surface-muted px-1.5 py-0.5 text-[10px] text-text-secondary font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {reason}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Submission & Action Section */}
      {!submittedEnquiryId && (
        <div className="rounded-2xl border-2 border-haniis-200 bg-surface p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-haniis-600">
                Next Step
              </span>
              <h3 className="text-xl font-bold text-text-primary mt-0.5">
                Lock in Your Blueprint &amp; Request Quotation
              </h3>
              <p className="text-xs text-text-secondary mt-1">
                Our planners will review your selected services and prepare an itemized proposal within 24 hours.
              </p>
            </div>

            <Button variant="outline" asChild className="shrink-0 border-haniis-300 text-haniis-800 hover:bg-haniis-50">
              <a href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}>
                <Calendar className="h-4 w-4 mr-2" />
                Call Planners ({COMPANY_INFO.contact.primaryPhone})
              </a>
            </Button>
          </div>

          <form onSubmit={handleSubmitEnquiry} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name *"
                placeholder="e.g. Priya Sharma"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                error={errors.customerName}
                required
              />

              <Input
                type="tel"
                label="Mobile Phone *"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={10}
                error={errors.phone}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                type="email"
                label="Email Address (Optional)"
                placeholder="for formal quotation PDF"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />

              <Input
                type="tel"
                label="WhatsApp Number (Optional)"
                placeholder="if different from mobile"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </div>

            {generalError && (
              <p className="text-xs text-error font-medium" role="alert">
                {generalError}
              </p>
            )}

            <Button
              type="submit"
              size="xl"
              className="w-full font-bold text-base"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Generating &amp; Submitting Proposal Request…
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" aria-hidden="true" />
                  Create My Celebration Blueprint &amp; Request Quote
                </>
              )}
            </Button>

            <p className="text-[11px] text-text-muted text-center">
              🔒 100% private. No spam. A dedicated Haniis coordinator will contact you with your blueprint quotation.
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
