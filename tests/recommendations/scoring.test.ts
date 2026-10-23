import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SCORING_WEIGHTS,
  RECOMMENDATION_RULE_VERSION,
  RecommendationInput,
} from '../../src/features/recommendations/types.js';
import {
  calculateOccasionFit,
  calculateRequestedServiceFit,
  calculateBudgetFit,
  calculateServiceScore,
} from '../../src/features/recommendations/scoring.js';
import { generateRecommendations } from '../../src/features/recommendations/engine.js';
import { Service } from '../../src/lib/core/index.js';


describe('Recommendation Scoring Engine — 5-Factor Baseline', () => {
  it('should maintain exact 5-factor weights summing to 1.0', () => {
    const {
      occasionFit,
      requestedServiceFit,
      budgetFit,
      stylePreferenceFit,
      locationLogisticsFit,
    } = DEFAULT_SCORING_WEIGHTS;

    assert.equal(occasionFit, 0.30, 'Occasion fit weight must be 0.30');
    assert.equal(requestedServiceFit, 0.25, 'Requested service fit weight must be 0.25');
    assert.equal(budgetFit, 0.20, 'Budget fit weight must be 0.20');
    assert.equal(stylePreferenceFit, 0.15, 'Style preference fit weight must be 0.15');
    assert.equal(locationLogisticsFit, 0.10, 'Location logistics fit weight must be 0.10');

    const total =
      occasionFit +
      requestedServiceFit +
      budgetFit +
      stylePreferenceFit +
      locationLogisticsFit;

    assert.ok(Math.abs(total - 1.0) < 0.0001, 'Weights must sum to 1.0');
  });

  it('should expose the baseline rule version v1.0.0-rules-baseline', () => {
    assert.equal(RECOMMENDATION_RULE_VERSION, 'v1.0.0-rules-baseline');
  });

  it('should correctly score occasion fit for services', () => {
    const weddingMandapService: Service = {
      id: 'srv-wedding-mandap',
      name: 'Grand Wedding Mandap Decoration',
      categoryId: 'decoration',
      description: 'Traditional and floral mandap setups',
      keywords: ['wedding', 'mandap', 'floral', 'stage'],
      isActive: true,
    };

    // Direct keyword/name match returns 1.0
    const weddingFit = calculateOccasionFit(weddingMandapService, 'wedding');
    assert.equal(weddingFit, 1.0);

    // Mismatched service category
    const corporateFit = calculateOccasionFit(
      {
        ...weddingMandapService,
        name: 'Bridal Saree Couture',
        categoryId: 'makeup-beauty',
        keywords: ['bridal', 'makeup'],
      },
      'corporate-event'
    );
    assert.ok(corporateFit <= 0.3, 'Bridal makeup should have low affinity for corporate events');
  });

  it('should boost requested services', () => {
    const decorService: Service = {
      id: 'srv-decor-stage',
      name: 'Stage Decor',
      categoryId: 'decoration',
      description: 'Stage decor',
      keywords: ['stage'],
      isActive: true,
    };

    const requestedFit = calculateRequestedServiceFit(decorService, ['srv-decor-stage']);
    assert.equal(requestedFit, 1.0, 'Directly requested service must score 1.0');

    const notRequestedFit = calculateRequestedServiceFit(decorService, ['srv-photo-candid']);
    assert.equal(notRequestedFit, 0.5, 'Unrequested service in different category should score 0.5');

    const noRequestsFit = calculateRequestedServiceFit(decorService, []);
    assert.equal(noRequestsFit, 0.75, 'Neutral baseline when no specific requests');
  });

  it('should safely score budgets without negative values', () => {
    const unknownInput: RecommendationInput = {
      occasion: 'wedding',
      budget: { type: 'unknown' },
    };
    assert.equal(calculateBudgetFit(unknownInput), 0.8, 'Unknown budget receives neutral 0.8');

    const flexibleInput: RecommendationInput = {
      occasion: 'wedding',
      budget: { type: 'flexible' },
    };
    assert.equal(calculateBudgetFit(flexibleInput), 0.8, 'Flexible budget receives 0.8');
  });

  it('should calculate weighted composite score with explainable components', () => {
    const decorService: Service = {
      id: 'srv-wedding-decor',
      name: 'Grand Wedding Mandap',
      categoryId: 'decoration',
      description: 'Bespoke floral mandap',
      keywords: ['wedding', 'mandap', 'floral'],
      isActive: true,
    };

    const input: RecommendationInput = {
      occasion: 'wedding',
      requestedServices: ['srv-wedding-decor'],
      budget: { type: 'exact', amount: 150000 },
      location: 'Hyderabad',
      preferredStyle: ['royal', 'traditional'],
    };

    const result = calculateServiceScore(decorService, input, DEFAULT_SCORING_WEIGHTS);
    assert.ok(result.score >= 0.8, 'High affinity service should score above 0.8');
    assert.equal(result.componentScores.requestedServiceFit, 1.0);
    assert.equal(result.componentScores.occasionFit, 1.0);
    assert.ok(result.componentScores.locationLogisticsFit >= 0.8);
  });

  it('should generate recommendations with rule version and provisional estimates', () => {
    const input: RecommendationInput = {
      occasion: 'wedding',
      budget: { type: 'range', min: 100000, max: 300000 },
      requestedServices: ['srv-decoration-mandap'],
      location: 'Hyderabad',
      preferredStyle: ['royal', 'traditional'],
    };

    const recs = generateRecommendations(input);

    assert.equal(recs.ruleVersion, 'v1.0.0-rules-baseline');
    assert.ok(recs.services.length > 0, 'Must produce recommended services');
    assert.ok(recs.estimatedInvestment, 'Must calculate provisional investment range');
    assert.ok(recs.estimatedInvestment.min > 0);
    assert.ok(recs.estimatedInvestment.max >= recs.estimatedInvestment.min);

    // Each service must have explainable fit score
    for (const rec of recs.services) {
      assert.ok(rec.confidence >= 0 && rec.confidence <= 1.0);
      assert.ok(rec.reasons.length > 0);
      assert.ok(rec.componentScores, 'Must include breakdown scores');
      assert.equal(rec.verificationStatus, 'quotation-required');
    }
  });
});
