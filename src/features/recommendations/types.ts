import { VisualAsset, Service, BudgetInput } from '@haniis/core';

export const RECOMMENDATION_RULE_VERSION = 'v1.0.0-rules-baseline';

export interface BusinessRules {
  business: string;
  version: string;
  supported_states: string[];
  state_aliases: Record<string, string>;
  messages: {
    outside_coverage: string;
    missing_location: string;
    quotation_required: string;
    availability_unknown: string;
  };
  ranking_weights: {
    occasion: number;
    requested_service: number;
    budget: number;
    style: number;
    location: number;
  };
}

export interface EnginePlanningRequest {
  occasion: string;
  state: string;
  city: string;
  guest_count: number;
  budget_max?: number | null;
  preferred_style?: string[];
  requested_services?: string[];
  event_date?: string | null;
}

export interface CatalogueServiceItem {
  service_id: string;
  service_name: string;
  category: string;
  compatible_occasions?: string;
  styles?: string;
  price_min?: string | number | null;
  price_max?: string | number | null;
  price_basis?: string;
  capacity_min?: string | number | null;
  capacity_max?: string | number | null;
  service_locations?: string;
  availability_status?: string;
  available_dates?: string;
  inclusions?: string;
  data_status?: string;
}

export interface RecommendationItem {
  service_id: string;
  service_name: string;
  category: string;
  score: number;
  status: 'eligible' | 'requires_confirmation';
  reasons: string[];
  confirmations: string[];
  price_min: number | null;
  price_max: number | null;
  price_basis: string;
  data_status: string;
}

export interface RecommendationEngineResult {
  status: 'ok' | 'needs_location' | 'outside_coverage' | 'needs_details';
  message?: string;
  state?: string;
  recommendations: RecommendationItem[];
  eligible_count?: number;
  mode?: 'illustrative_demo' | 'verified_catalogue';
}

export interface BudgetSummaryResult {
  verified_price_upper_sum: number | null;
  complete: boolean;
  budget_max: number | null | undefined;
  within_budget: boolean | null;
  message: string;
}

export interface ScoringWeights {
  occasionFit: number;
  requestedServiceFit: number;
  budgetFit: number;
  stylePreferenceFit: number;
  locationLogisticsFit: number;
}

export const DEFAULT_SCORING_WEIGHTS: ScoringWeights = {
  occasionFit: 0.30,
  requestedServiceFit: 0.25,
  budgetFit: 0.20,
  stylePreferenceFit: 0.15,
  locationLogisticsFit: 0.10,
};

export interface RecommendationInput {
  occasion: string;
  requestedServices?: string[];
  guestCount?: number;
  location?: string;
  budget?: BudgetInput;
  season?: string;
  preferredStyle?: string[];
  weights?: Partial<ScoringWeights>;
}

export interface ComponentFitScores {
  occasionFit: number;
  requestedServiceFit: number;
  budgetFit: number;
  stylePreferenceFit: number;
  locationLogisticsFit: number;
}

export interface RecommendationScore {
  relevance: number;
  variety: number;
  novelty: number;
  contextFit: number;
  overall: number;
}

export interface VisualRecommendation {
  asset: VisualAsset;
  score: RecommendationScore;
  reason: string;
}

export type VerificationStatus = 'verified' | 'provisional' | 'quotation-required';
export type EligibilityDecision = 'eligible' | 'ineligible' | 'conditional';

export interface ServiceRecommendation {
  serviceId: string;
  service: Service;
  confidence: number;
  score: number;
  componentScores: ComponentFitScores;
  eligibilityDecision: EligibilityDecision;
  reasons: string[];
  warnings: string[];
  verificationStatus: VerificationStatus;
  ruleVersion: string;
}

export interface RecommendationOutput {
  ruleVersion: string;
  weightsUsed: ScoringWeights;
  visuals: VisualRecommendation[];
  services: ServiceRecommendation[];
  estimatedInvestment?: {
    min: number;
    max: number;
    basis: 'verified-total' | 'provisional-estimate';
    includesInScopeCount: number;
  };
  fallbacks?: {
    hasCoverageIssue: boolean;
    missingInfo?: string[];
    suggestedAction?: string;
  };
}
