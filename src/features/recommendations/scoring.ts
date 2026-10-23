import { VisualAsset, Service } from '@haniis/core';
import { getBudgetRange } from '@haniis/core';
import {
  RecommendationInput,
  ScoringWeights,
  DEFAULT_SCORING_WEIGHTS,
  ComponentFitScores,
} from './types';

/**
 * Calculates normalized occasion fit (0.0 - 1.0)
 */
export function calculateOccasionFit(
  service: Service,
  inputOccasion: string
): number {
  if (!inputOccasion) return 0.5; // neutral when unknown
  const lowerOccasion = inputOccasion.toLowerCase();
  
  // High affinity match in keywords or name
  if (
    service.name.toLowerCase().includes(lowerOccasion) ||
    service.keywords.some((k) => k.toLowerCase().includes(lowerOccasion))
  ) {
    return 1.0;
  }

  // Broad occasion compatibility mappings
  if (lowerOccasion.includes('wedding') || lowerOccasion.includes('engagement') || lowerOccasion.includes('reception')) {
    if (['decoration', 'photography', 'event-management', 'makeup-beauty', 'designer-studio', 'entertainment'].includes(service.categoryId)) {
      return 0.9;
    }
  } else if (lowerOccasion.includes('birthday') || lowerOccasion.includes('baby-shower')) {
    if (['decoration', 'entertainment', 'photography'].includes(service.categoryId)) {
      return 0.95;
    }
    if (['designer-studio', 'makeup-beauty'].includes(service.categoryId)) {
      return 0.6;
    }
  } else if (lowerOccasion.includes('corporate') || lowerOccasion.includes('college')) {
    if (['event-management', 'entertainment', 'photography'].includes(service.categoryId)) {
      return 0.95;
    }
    if (service.categoryId === 'makeup-beauty') {
      return 0.2;
    }
  }

  return 0.7; // default moderate compatibility for core celebration services
}

/**
 * Calculates requested service fit (0.0 - 1.0)
 */
export function calculateRequestedServiceFit(
  service: Service,
  requestedServices?: string[]
): number {
  if (!requestedServices || requestedServices.length === 0) {
    return 0.75; // No explicit requests, neutral baseline
  }

  if (requestedServices.includes(service.id)) {
    return 1.0; // Directly requested
  }

  // Complementary category boost
  const categoryRequested = requestedServices.some((reqId) => reqId.startsWith(service.categoryId));
  if (categoryRequested) {
    return 0.85;
  }

  return 0.5;
}

/**
 * Calculates budget fit (0.0 - 1.0)
 */
export function calculateBudgetFit(
  input: RecommendationInput,
  asset?: VisualAsset
): number {
  if (!input.budget || input.budget.type === 'unknown' || input.budget.type === 'flexible') {
    return 0.8; // Unknown budget is not penalized
  }

  const range = getBudgetRange(input.budget);
  if (!range || !range.min || !range.max) {
    return 0.8;
  }

  if (asset && asset.budgetRange) {
    if (asset.budgetRange.min <= range.max && asset.budgetRange.max >= range.min) {
      return 1.0;
    }
    // Partial proximity
    if (asset.budgetRange.min <= range.max * 1.25) {
      return 0.6;
    }
    return 0.3;
  }

  return 0.75;
}

/**
 * Calculates style & preference fit (0.0 - 1.0)
 */
export function calculateStylePreferenceFit(
  asset: VisualAsset,
  preferredStyle?: string[]
): number {
  if (!preferredStyle || preferredStyle.length === 0) {
    return 0.8; // neutral when unstated
  }

  const matches = asset.style.filter((s) =>
    preferredStyle.some((p) => p.toLowerCase() === s.toLowerCase())
  );

  return matches.length > 0 ? 1.0 : 0.4;
}

/**
 * Calculates location & logistics fit (0.0 - 1.0)
 */
export function calculateLocationLogisticsFit(
  location?: string,
  asset?: VisualAsset
): number {
  if (!location) {
    return 0.85; // Default coverage within Telangana/AP
  }

  const loc = location.toLowerCase();
  const covered = ['hyderabad', 'secunderabad', 'warangal', 'vijayawada', 'visakhapatnam', 'telangana', 'andhra'];
  const isCovered = covered.some((c) => loc.includes(c));

  if (!isCovered) {
    return 0.3; // Out-of-coverage warning
  }

  if (asset && asset.locationSuitability.length > 0) {
    const assetMatches = asset.locationSuitability.some((s) => loc.includes(s.toLowerCase()));
    return assetMatches ? 1.0 : 0.85;
  }

  return 0.95;
}

/**
 * Versioned 5-factor weighted scoring baseline:
 * Score = 0.30 × occasion fit
 *       + 0.25 × requested-service fit
 *       + 0.20 × budget fit
 *       + 0.15 × style/preference fit
 *       + 0.10 × location/logistics fit
 */
export function calculateServiceScore(
  service: Service,
  input: RecommendationInput,
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS,
  sampleAsset?: VisualAsset
): { score: number; componentScores: ComponentFitScores } {
  const occasionFit = calculateOccasionFit(service, input.occasion);
  const requestedServiceFit = calculateRequestedServiceFit(service, input.requestedServices);
  const budgetFit = calculateBudgetFit(input, sampleAsset);
  const stylePreferenceFit = sampleAsset ? calculateStylePreferenceFit(sampleAsset, input.preferredStyle) : 0.8;
  const locationLogisticsFit = calculateLocationLogisticsFit(input.location, sampleAsset);

  const totalScore =
    occasionFit * weights.occasionFit +
    requestedServiceFit * weights.requestedServiceFit +
    budgetFit * weights.budgetFit +
    stylePreferenceFit * weights.stylePreferenceFit +
    locationLogisticsFit * weights.locationLogisticsFit;

  return {
    score: Math.min(1.0, Math.max(0.0, totalScore)),
    componentScores: {
      occasionFit,
      requestedServiceFit,
      budgetFit,
      stylePreferenceFit,
      locationLogisticsFit,
    },
  };
}

export function calculateRelevanceScore(asset: VisualAsset, input: RecommendationInput): number {
  let score = 0;
  if (asset.occasion.includes(input.occasion)) score += 0.4;

  if (input.budget && asset.budgetRange) {
    const range = getBudgetRange(input.budget);
    if (range && range.min && range.max) {
      if (asset.budgetRange.min <= range.max && asset.budgetRange.max >= range.min) {
        score += 0.3;
      }
    }
  } else {
    score += 0.3;
  }

  if (input.guestCount && asset.guestRange) {
    if (input.guestCount >= asset.guestRange.min && input.guestCount <= asset.guestRange.max) {
      score += 0.3;
    }
  } else {
    score += 0.3;
  }

  return score;
}

export function calculateVarietyScore(selectedAssets: VisualAsset[], candidate: VisualAsset): number {
  if (selectedAssets.length === 0) return 1.0;
  const hasSameStyle = selectedAssets.some((a) =>
    a.style.some((s) => candidate.style.includes(s))
  );
  const hasSameSceneType = selectedAssets.some((a) => a.sceneType === candidate.sceneType);
  let score = 1.0;
  if (hasSameStyle) score -= 0.4;
  if (hasSameSceneType) score -= 0.4;
  return Math.max(0, score);
}

export function calculateNoveltyScore(candidate: VisualAsset, previouslyShownIds: string[]): number {
  return previouslyShownIds.includes(candidate.id) ? 0.2 : 1.0;
}

export function calculateContextFitScore(asset: VisualAsset, input: RecommendationInput): number {
  let score = 1.0;
  if (input.season && asset.season.length > 0 && !asset.season.includes(input.season)) {
    score -= 0.5;
  }
  if (input.location && asset.locationSuitability.length > 0) {
    const isIndoor = input.location.toLowerCase().includes('indoor');
    const isOutdoor = input.location.toLowerCase().includes('outdoor');
    if (isIndoor && !asset.locationSuitability.includes('indoor')) score -= 0.3;
    if (isOutdoor && !asset.locationSuitability.includes('outdoor')) score -= 0.3;
  }
  return Math.max(0, score);
}

export function calculateOverallScore(
  relevance: number,
  variety: number,
  novelty: number,
  contextFit: number,
  weights = { relevance: 0.5, variety: 0.2, novelty: 0.1, contextFit: 0.2 }
): number {
  return (
    relevance * weights.relevance +
    variety * weights.variety +
    novelty * weights.novelty +
    contextFit * weights.contextFit
  );
}

