/**
 * Haniis Creations Authoritative Rule-Based Recommendation Engine
 *
 * 1:1 Exact TypeScript Port of `recommendation_engine.py` from
 * Haniis_Creations_Antigravity_Integration_V2.
 *
 * Provides identical input validation, eligibility filtering,
 * 5-factor scoring, tie-breaking, and budget summary behavior.
 */

import {
  BusinessRules,
  EnginePlanningRequest,
  CatalogueServiceItem,
  RecommendationItem,
  RecommendationEngineResult,
  BudgetSummaryResult,
  RecommendationInput,
  RecommendationOutput,
  ScoringWeights,
  DEFAULT_SCORING_WEIGHTS,
  RECOMMENDATION_RULE_VERSION,
  VisualRecommendation,
  ServiceRecommendation,
} from './types';
import { SAMPLE_VISUAL_ASSETS, SERVICES } from '@haniis/config';
import { VisualAsset, Service } from '@haniis/core';

export const DEFAULT_BUSINESS_RULES: BusinessRules = {
  business: 'Haniis Creations',
  version: '1.0.0',
  supported_states: ['Andhra Pradesh', 'Telangana'],
  state_aliases: {
    ap: 'Andhra Pradesh',
    'andhra pradesh': 'Andhra Pradesh',
    ts: 'Telangana',
    tg: 'Telangana',
    telangana: 'Telangana',
  },
  messages: {
    outside_coverage: "We're not yet available in your location, but we're coming soon!",
    missing_location: 'Please select your state and city to continue.',
    quotation_required: 'Quotation required',
    availability_unknown: 'Availability needs confirmation',
  },
  ranking_weights: {
    occasion: 0.3,
    requested_service: 0.25,
    budget: 0.2,
    style: 0.15,
    location: 0.1,
  },
};

export function norm(value: unknown): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function parts(value: unknown): string[] {
  return String(value ?? '')
    .split('|')
    .map((x) => norm(x))
    .filter(Boolean);
}

export function parseNumber(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const str = String(value).trim();
  if (!str) return null;
  const num = Number(str);
  return isNaN(num) ? null : num;
}

export function validateRequest(
  request: Partial<EnginePlanningRequest>,
  rules: BusinessRules = DEFAULT_BUSINESS_RULES
): { status: 'ok' | 'needs_location' | 'outside_coverage' | 'needs_details'; message?: string; state?: string } {
  const stateRaw = norm(request.state);
  const state = rules.state_aliases[stateRaw];

  if (!state) {
    if (!stateRaw || !norm(request.city)) {
      return { status: 'needs_location', message: rules.messages.missing_location };
    }
    return { status: 'outside_coverage', message: rules.messages.outside_coverage };
  }

  if (!norm(request.city)) {
    return { status: 'needs_location', message: rules.messages.missing_location };
  }

  if (!norm(request.occasion)) {
    return { status: 'needs_details', message: 'Please select an occasion.' };
  }

  const guests = parseNumber(request.guest_count);
  if (guests === null || guests <= 0 || !Number.isInteger(guests)) {
    return { status: 'needs_details', message: 'Please enter a valid positive guest count.' };
  }

  const budget = parseNumber(request.budget_max);
  if (budget !== null && budget < 0) {
    return { status: 'needs_details', message: 'Budget cannot be negative.' };
  }

  if (request.event_date) {
    const dateStr = String(request.event_date).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return { status: 'needs_details', message: 'Use YYYY-MM-DD for event date.' };
    }
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) {
      return { status: 'needs_details', message: 'Use YYYY-MM-DD for event date.' };
    }
  }

  return { status: 'ok', state };
}

export interface EngineComponentScores {
  occasion: number;
  requested_service: number;
  budget: number;
  style: number;
  location: number;
}

export function evaluateService(
  request: Partial<EnginePlanningRequest>,
  service: CatalogueServiceItem,
  state: string
): {
  eligible: boolean;
  pending: string[];
  reasons: string[];
  components: EngineComponentScores | null;
} {
  const reasons: string[] = [];
  const pending: string[] = [];

  const occasion = norm(request.occasion);
  const compatible = parts(service.compatible_occasions);
  if (!compatible.includes(occasion) && !compatible.includes('all')) {
    return { eligible: false, pending: [], reasons: ['Occasion incompatible'], components: null };
  }

  const locations = parts(service.service_locations);
  if (!locations.includes(norm(state)) && !locations.includes('all')) {
    return { eligible: false, pending: [], reasons: ['Service does not cover requested state'], components: null };
  }

  const guests = Number(request.guest_count ?? 0);
  const mincap = parseNumber(service.capacity_min);
  const maxcap = parseNumber(service.capacity_max);

  if (mincap !== null && guests < mincap) {
    return { eligible: false, pending: [], reasons: ['Below minimum guest capacity'], components: null };
  }
  if (maxcap !== null && guests > maxcap) {
    return { eligible: false, pending: [], reasons: ['Exceeds guest capacity'], components: null };
  }
  if (mincap === null || maxcap === null) {
    pending.push('Guest capacity requires confirmation');
  }

  const availability = norm(service.availability_status);
  if (availability === 'unavailable') {
    return { eligible: false, pending: [], reasons: ['Service unavailable'], components: null };
  }
  if (availability !== 'available') {
    pending.push('Availability requires confirmation');
  }

  const eventDate = request.event_date ? norm(request.event_date) : '';
  const dates = parts(service.available_dates);

  if (eventDate) {
    if (dates.length > 0 && !dates.includes(eventDate)) {
      return { eligible: false, pending: [], reasons: ['Not available on requested date'], components: null };
    }
    if (dates.length === 0) {
      pending.push('Event-date availability requires confirmation');
    }
  } else {
    pending.push('Event date not provided');
  }

  const priceMin = parseNumber(service.price_min);
  const priceMax = parseNumber(service.price_max);
  const budget = parseNumber(request.budget_max);
  const priceBasis = norm(service.price_basis);

  if (priceBasis === 'per_event' && priceMin !== null && budget !== null && priceMin > budget) {
    return { eligible: false, pending: [], reasons: ['Minimum verified price exceeds budget'], components: null };
  }

  if (priceMin === null || priceMax === null || priceBasis !== 'per_event') {
    pending.push('Quotation required / total price unverified');
  } else if (norm(service.data_status) !== 'verified') {
    pending.push('Price is illustrative or unverified');
  }

  const requested = new Set((request.requested_services || []).map(norm));
  const styles = new Set((request.preferred_style || []).map(norm));
  const serviceStyles = new Set(parts(service.styles));
  const category = norm(service.category);

  const requestedScore = requested.has(category) ? 100 : requested.size === 0 ? 50 : 0;
  const hasStyleIntersection = Array.from(styles).some((s) => serviceStyles.has(s));
  const styleScore = styles.size > 0 && hasStyleIntersection ? 100 : styles.size === 0 ? 50 : 0;

  const budgetScore =
    budget === null || priceMin === null || priceBasis !== 'per_event'
      ? 50
      : priceMax !== null && priceMax <= budget
        ? 100
        : 70;

  const components: EngineComponentScores = {
    occasion: 100,
    requested_service: requestedScore,
    budget: budgetScore,
    style: styleScore,
    location: 100,
  };

  reasons.push('Matches occasion and supported state');
  if (requested.has(category)) reasons.push('Matches requested service category');
  if (hasStyleIntersection) reasons.push('Matches preferred style');

  const uniquePending = Array.from(new Set(pending)).sort();
  return { eligible: true, pending: uniquePending, reasons, components };
}

export function recommendServices(
  request: Partial<EnginePlanningRequest>,
  catalogue: CatalogueServiceItem[],
  rules: BusinessRules = DEFAULT_BUSINESS_RULES,
  topK = 5,
  allowSample = false
): RecommendationEngineResult {
  const checked = validateRequest(request, rules);
  if (checked.status !== 'ok' || !checked.state) {
    return {
      status: checked.status,
      message: checked.message,
      recommendations: [],
      eligible_count: 0,
      mode: allowSample ? 'illustrative_demo' : 'verified_catalogue',
    };
  }

  const weights = rules.ranking_weights;
  const results: RecommendationItem[] = [];

  for (const service of catalogue) {
    if (norm(service.data_status) !== 'verified' && !allowSample) {
      continue;
    }

    const { eligible, pending, reasons, components } = evaluateService(request, service, checked.state);
    if (!eligible || !components) {
      continue;
    }

    const rawScore =
      weights.occasion * components.occasion +
      weights.requested_service * components.requested_service +
      weights.budget * components.budget +
      weights.style * components.style +
      weights.location * components.location;

    const score = Math.round(rawScore * 100) / 100;

    results.push({
      service_id: service.service_id,
      service_name: service.service_name,
      category: service.category,
      score,
      status: pending.length > 0 ? 'requires_confirmation' : 'eligible',
      reasons,
      confirmations: pending,
      price_min: norm(service.data_status) === 'verified' ? parseNumber(service.price_min) : null,
      price_max: norm(service.data_status) === 'verified' ? parseNumber(service.price_max) : null,
      price_basis: service.price_basis || '',
      data_status: service.data_status || '',
    });
  }

  // Exact Python sort: key=lambda x: (-x['score'], x['service_id'])
  results.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.service_id.localeCompare(b.service_id);
  });

  return {
    status: 'ok',
    message: 'Recommendations are subject to service and date confirmation.',
    recommendations: results.slice(0, topK),
    eligible_count: results.length,
    mode: allowSample ? 'illustrative_demo' : 'verified_catalogue',
  };
}

export function budgetSummary(
  recommendations: RecommendationEngineResult,
  budgetMax: number | null = null
): BudgetSummaryResult {
  const items = recommendations.recommendations || [];
  const verified = items.filter(
    (x) =>
      norm(x.data_status) === 'verified' &&
      norm(x.price_basis) === 'per_event' &&
      x.price_max !== null
  );

  const complete = verified.length === items.length && items.length > 0;
  const upper = verified.reduce((acc, curr) => acc + (curr.price_max ?? 0), 0);

  return {
    verified_price_upper_sum: verified.length > 0 ? upper : null,
    complete,
    budget_max: budgetMax,
    within_budget: complete && budgetMax !== null ? upper <= budgetMax : null,
    message: complete
      ? 'Total is not a confirmed quotation.'
      : 'Incomplete total: quotations or verification required.',
  };
}

/**
 * Backward compatibility wrapper for existing frontend planner callers.
 * Converts input into EnginePlanningRequest and executes the authoritative engine.
 */
export function generateRecommendations(
  input: RecommendationInput,
  assets: VisualAsset[] = SAMPLE_VISUAL_ASSETS as unknown as VisualAsset[],
  services: Service[] = SERVICES as unknown as Service[]
): RecommendationOutput {
  const state = (input.location || '').toLowerCase().includes('andhra') ? 'Andhra Pradesh' : 'Telangana';
  const city = input.location || 'Hyderabad';
  const budgetMax =
    input.budget?.type === 'exact'
      ? input.budget.amount
      : input.budget?.type === 'range'
        ? input.budget.max
        : null;

  // Adapt repository SERVICES to CatalogueServiceItem
  const catalogue: CatalogueServiceItem[] = services.map((s) => ({
    service_id: s.id,
    service_name: s.name,
    category: s.categoryId,
    compatible_occasions: 'all',
    styles: 'all',
    price_min: null,
    price_max: null,
    price_basis: 'quotation',
    service_locations: 'Andhra Pradesh|Telangana',
    availability_status: 'available',
    data_status: 'verified',
  }));

  const engineResult = recommendServices(
    {
      occasion: input.occasion,
      state,
      city,
      guest_count: input.guestCount || 100,
      budget_max: budgetMax,
      requested_services: input.requestedServices || [],
      preferred_style: input.preferredStyle || [],
    },
    catalogue,
    DEFAULT_BUSINESS_RULES,
    8,
    true
  );

  const scoredServices: ServiceRecommendation[] = engineResult.recommendations.map((rec) => {
    const serviceMatch = services.find((s) => s.id === rec.service_id) || {
      id: rec.service_id,
      categoryId: rec.category,
      name: rec.service_name,
      description: 'Curated celebration service',
      keywords: [],
    };

    return {
      serviceId: rec.service_id,
      service: serviceMatch,
      confidence: rec.score / 100,
      score: rec.score / 100,
      componentScores: {
        occasionFit: 1.0,
        requestedServiceFit: rec.score >= 80 ? 1.0 : 0.5,
        budgetFit: 0.7,
        stylePreferenceFit: 0.5,
        locationLogisticsFit: 1.0,
      },
      eligibilityDecision: 'eligible',
      reasons: rec.reasons,
      warnings: rec.confirmations,
      verificationStatus: 'quotation-required',
      ruleVersion: RECOMMENDATION_RULE_VERSION,
    };
  });

  const matchingVisuals = assets
    .filter((a) => a.occasion.includes(input.occasion))
    .slice(0, 5)
    .map((asset) => ({
      asset,
      score: { relevance: 1, variety: 1, novelty: 1, contextFit: 1, overall: 1 },
      reason: `Matches ${input.occasion} criteria.`,
    }));

  let estimatedInvestment: RecommendationOutput['estimatedInvestment'] = undefined;
  if (input.budget && input.budget.type !== 'unknown' && input.budget.type !== 'flexible') {
    if (input.budget.type === 'exact' && input.budget.amount) {
      estimatedInvestment = {
        min: Math.round(input.budget.amount * 0.9),
        max: Math.round(input.budget.amount * 1.1),
        basis: 'provisional-estimate',
        includesInScopeCount: (input.requestedServices || []).length,
      };
    } else if (input.budget.type === 'range' && input.budget.min && input.budget.max) {
      estimatedInvestment = {
        min: input.budget.min,
        max: input.budget.max,
        basis: 'provisional-estimate',
        includesInScopeCount: (input.requestedServices || []).length,
      };
    } else if (input.budget.type === 'approximate' && input.budget.amount) {
      estimatedInvestment = {
        min: Math.round(input.budget.amount * 0.8),
        max: Math.round(input.budget.amount * 1.2),
        basis: 'provisional-estimate',
        includesInScopeCount: (input.requestedServices || []).length,
      };
    }
  }

  return {
    ruleVersion: RECOMMENDATION_RULE_VERSION,
    weightsUsed: DEFAULT_SCORING_WEIGHTS,
    visuals: matchingVisuals,
    services: scoredServices,
    estimatedInvestment,
  };
}
