'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BudgetInput,
  CelebrationBlueprint,
  Step1Schema,
  Step2Schema,
} from '@haniis/core';
import {
  generateRecommendations,
  generateBlueprint,
  RecommendationOutput,
  RecommendationInput,
} from '@haniis/services';
import {
  CELEBRATION_TYPES,
  SERVICES,
  SAMPLE_VISUAL_ASSETS,
  CelebrationPackage,
  getPackageById,
} from '@haniis/config';
import { DesignerProgress } from './designer-progress';
import { StepCelebrationType } from './step-celebration-type';
import { StepEventDetails } from './step-event-details';
import { StepBudget } from './step-budget';
import { StepServices } from './step-services';
import { StepPreferences, PreferencesState } from './step-preferences';
import { StepRecommendations } from './step-recommendations';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Sparkles, RotateCcw } from 'lucide-react';

export function CelebrationDesigner() {
  const searchParams = useSearchParams();
  const packageParam = searchParams.get('package');
  const initialPackage = React.useMemo(() => getPackageById(packageParam), [packageParam]);
  const requestedInitialType = searchParams.get('type') || initialPackage?.defaultOccasion || 'wedding';
  const initialCelebration =
    CELEBRATION_TYPES.find((type) => type.id === requestedInitialType) ?? CELEBRATION_TYPES[0];
  const initialTypeFromQuery = initialCelebration.id;

  // Step state
  const [currentStep, setCurrentStep] = React.useState<number>(1);
  const [maxStepReached, setMaxStepReached] = React.useState<number>(1);

  // Package state
  const [selectedPackage, setSelectedPackage] = React.useState<CelebrationPackage | undefined>(initialPackage);

  // Form states
  const [celebrationType, setCelebrationType] = React.useState<string>(
    initialTypeFromQuery
  );
  const celebration = CELEBRATION_TYPES.find((type) => type.id === celebrationType);
  const occasionServices = React.useMemo(
    () => SERVICES.filter((service) => celebration?.serviceIds.includes(service.id)),
    [celebration]
  );
  const occasionServiceIds = React.useMemo(
    () => new Set(occasionServices.map((service) => service.id)),
    [occasionServices]
  );
  const [date, setDate] = React.useState<string>('');
  const [location, setLocation] = React.useState<string>('Hyderabad');
  const [guestCount, setGuestCount] = React.useState<number | undefined>(100);
  const [budget, setBudget] = React.useState<BudgetInput>(
    initialPackage
      ? { type: 'approximate', amount: initialPackage.startingPrice }
      : { type: 'flexible' }
  );
  const [selectedServices, setSelectedServices] = React.useState<string[]>(
    initialPackage
      ? initialPackage.serviceIds.filter((serviceId) =>
          initialCelebration.serviceIds.includes(serviceId)
        )
      : []
  );
  const [requirements, setRequirements] = React.useState<string>('');
  const [preferences, setPreferences] = React.useState<PreferencesState>({});

  const handleSelectPackage = React.useCallback((pkg: CelebrationPackage) => {
    setSelectedPackage(pkg);
    const selectedCelebration = CELEBRATION_TYPES.find(
      (type) => type.id === celebrationType
    );
    setSelectedServices(
      pkg.serviceIds.filter((serviceId) =>
        selectedCelebration?.serviceIds.includes(serviceId)
      )
    );
  }, [celebrationType]);

  // Generated outputs
  const [recommendations, setRecommendations] =
    React.useState<RecommendationOutput | null>(null);
  const [blueprint, setBlueprint] =
    React.useState<CelebrationBlueprint | null>(null);

  // Step validation errors
  const [stepErrors, setStepErrors] = React.useState<Record<string, string>>({});
  const [isLoadingRecommendations, setIsLoadingRecommendations] = React.useState<boolean>(false);
  const [apiNotice, setApiNotice] = React.useState<string | null>(null);

  // Compute recommendations and blueprint when reaching Step 6
  const computeBlueprint = React.useCallback(async () => {
    setIsLoadingRecommendations(true);
    setApiNotice(null);

    const input: RecommendationInput = {
      occasion: celebrationType,
      guestCount,
      location,
      budget,
      season: preferences.season,
      requestedServices: selectedServices,
      preferredStyle: preferences.style ? [preferences.style] : [],
    };

    // Baseline deterministic in-memory computation
    const localOutput = generateRecommendations(
      input,
      SAMPLE_VISUAL_ASSETS,
      occasionServices
    );
    setRecommendations(localOutput);

    const bp = generateBlueprint({
      celebrationType,
      date,
      location,
      guestCount,
      budget,
      selectedServices,
      recommendedAssets: localOutput.visuals,
      packageId: selectedPackage?.id,
      packageName: selectedPackage?.name,
      packageStartingPrice: selectedPackage?.startingPrice,
    });
    setBlueprint({
      ...bp,
      additionalRequirements: requirements,
    });

    // Try server-side API recommendation engine
    try {
      const budgetMax =
        budget.type === 'exact' ? budget.amount : budget.type === 'range' ? budget.max : undefined;

      const payload = {
        occasion: celebrationType,
        city: location || 'Hyderabad',
        state: location?.toLowerCase().includes('andhra') ? 'Andhra Pradesh' : 'Telangana',
        guest_count: guestCount || 100,
        budget_max: budgetMax,
        requested_services: selectedServices,
        preferred_style: preferences.style ? [preferences.style] : [],
        event_date: date || undefined,
      };

      const res = await fetch('/api/planner/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.status === 'outside_coverage') {
          setApiNotice(json.message);
        } else if (json.status === 'ok' && json.recommendations?.length > 0) {
          // Enrich recommendation output with server-verified scoring
          setRecommendations((prev) => {
            if (!prev) return localOutput;
            return {
              ...prev,
              ruleVersion: json.ruleVersion || prev.ruleVersion,
              services: prev.services.map((svc) => {
                const apiMatch = json.recommendations.find(
                  (r: { service_id: string }) => r.service_id === svc.serviceId
                );
                if (apiMatch) {
                  return {
                    ...svc,
                    confidence: apiMatch.score / 100,
                    reasons: apiMatch.reasons || svc.reasons,
                    warnings: apiMatch.confirmations || svc.warnings,
                  };
                }
                return svc;
              }),
            };
          });
        }
      }
    } catch (err) {
      console.warn('Recommendation API call fallback to client scoring:', err);
    } finally {
      setIsLoadingRecommendations(false);
    }
  }, [
    celebrationType,
    date,
    location,
    guestCount,
    budget,
    selectedServices,
    selectedPackage,
    preferences,
    requirements,
    occasionServices,
  ]);

  // Validation before proceeding
  const validateStep = (step: number): boolean => {
    setStepErrors({});

    if (step === 1) {
      const result = Step1Schema.safeParse({ celebrationType });
      if (!result.success) {
        setStepErrors({
          celebrationType: result.error.errors[0]?.message || 'Select an occasion',
        });
        return false;
      }
      return true;
    }

    if (step === 2) {
      const result = Step2Schema.safeParse({
        date: date || undefined,
        location,
      });
      if (!result.success) {
        const errs: Record<string, string> = {};
        result.error.errors.forEach((e) => {
          if (e.path[0]) errs[e.path[0].toString()] = e.message;
        });
        setStepErrors(errs);
        return false;
      }
      return true;
    }

    if (step === 3) {
      // Budget can be any of the 5 valid types
      return true;
    }

    if (step === 4) {
      if (selectedServices.length === 0) {
        setStepErrors({
          services: 'Please select at least one service to continue',
        });
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) return;

    const nextStep = currentStep + 1;
    if (nextStep === 6) {
      computeBlueprint();
    }

    setCurrentStep(nextStep);
    setMaxStepReached((prev) => Math.max(prev, nextStep));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleStepJump = (stepNumber: number) => {
    if (stepNumber <= maxStepReached) {
      if (stepNumber === 6) {
        computeBlueprint();
      }
      setCurrentStep(stepNumber);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleToggleService = (serviceId: string) => {
    if (!occasionServiceIds.has(serviceId)) return;
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSelectMultipleServices = (serviceIds: string[]) => {
    setSelectedServices(
      Array.from(new Set(serviceIds.filter((serviceId) => occasionServiceIds.has(serviceId))))
    );
  };

  const handleSelectCelebrationType = (typeId: string) => {
    const nextCelebration = CELEBRATION_TYPES.find((type) => type.id === typeId);
    if (!nextCelebration) return;

    setCelebrationType(typeId);
    setSelectedServices((previous) =>
      previous.filter((serviceId) => nextCelebration.serviceIds.includes(serviceId))
    );
    setSelectedPackage(undefined);
    setRecommendations(null);
    setBlueprint(null);
    setApiNotice(null);
  };

  const handleRestart = () => {
    setCurrentStep(1);
    setMaxStepReached(1);
    setDate('');
    setRequirements('');
    setStepErrors({});
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Progress Track */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card">
        <DesignerProgress
          currentStep={currentStep}
          maxStepReached={maxStepReached}
          onStepClick={handleStepJump}
        />
      </div>

      {/* Step Canvas */}
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10 shadow-card min-h-[420px]">
        {currentStep === 1 && (
          <StepCelebrationType
            selectedType={celebrationType}
            onSelect={(typeId) => {
              handleSelectCelebrationType(typeId);
              setStepErrors({});
            }}
            selectedPackage={selectedPackage}
            error={stepErrors.celebrationType}
          />
        )}

        {currentStep === 2 && (
          <StepEventDetails
            date={date}
            onDateChange={setDate}
            location={location}
            onLocationChange={setLocation}
            guestCount={guestCount}
            onGuestCountChange={setGuestCount}
            errors={stepErrors}
          />
        )}

        {currentStep === 3 && (
          <StepBudget
            budget={budget}
            onChange={setBudget}
            selectedPackage={selectedPackage}
            error={stepErrors.budget}
          />
        )}

        {currentStep === 4 && (
          <StepServices
            celebrationType={celebrationType}
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            onSelectMultiple={handleSelectMultipleServices}
            requirements={requirements}
            onRequirementsChange={setRequirements}
            selectedPackage={selectedPackage}
            error={stepErrors.services}
          />
        )}

        {currentStep === 5 && (
          <StepPreferences
            preferences={preferences}
            onChange={setPreferences}
          />
        )}

        {currentStep === 6 && (
          <>
            {apiNotice && (
              <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-900 shadow-sm flex items-center gap-2">
                <span>ℹ️</span>
                <span>{apiNotice}</span>
              </div>
            )}
            {isLoadingRecommendations ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-burgundy/20 border-t-burgundy" />
                <div className="text-center">
                  <p className="text-sm font-semibold text-espresso">
                    Evaluating Celebration Blueprint...
                  </p>
                  <p className="text-xs text-espresso-muted mt-1">
                    Scoring verified services across occasion, logistics, style, and budget fit.
                  </p>
                </div>
              </div>
            ) : recommendations && blueprint ? (
              <StepRecommendations
                blueprint={blueprint}
                recommendations={recommendations}
                selectedServices={selectedServices}
                selectedPackage={selectedPackage}
                onSelectPackage={handleSelectPackage}
                onToggleRecommendedService={handleToggleService}
                onRestart={handleRestart}
              />
            ) : null}
          </>
        )}
      </div>

      {/* Navigation Footer Controls */}
      <div className="flex items-center justify-between gap-4 pt-2">
        {currentStep > 1 && currentStep < 6 ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Button>
        ) : currentStep === 6 ? (
          <Button
            type="button"
            variant="outline"
            onClick={handleRestart}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start Over
          </Button>
        ) : (
          <div />
        )}

        {currentStep < 6 && (
          <Button
            type="button"
            size="lg"
            onClick={handleNext}
            className="flex items-center gap-2 min-w-[140px]"
          >
            {currentStep === 5 ? (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Generate Blueprint
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
