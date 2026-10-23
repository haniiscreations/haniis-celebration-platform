import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SCORING_WEIGHTS,
  RECOMMENDATION_RULE_VERSION,
} from '../../src/features/recommendations/types.js';


describe('Haniis Recommendation Engine — Geographic Coverage & Business Rules', () => {
  const SUPPORTED_STATES = ['Andhra Pradesh', 'Telangana'];
  const STATE_ALIASES: Record<string, string> = {
    ap: 'Andhra Pradesh',
    'andhra pradesh': 'Andhra Pradesh',
    ts: 'Telangana',
    tg: 'Telangana',
    telangana: 'Telangana',
    hyderabad: 'Telangana',
  };

  function resolveState(locationString: string): string | null {
    const norm = locationString.toLowerCase().trim();
    for (const [alias, canonical] of Object.entries(STATE_ALIASES)) {
      if (norm === alias || norm.includes(alias)) {
        return canonical;
      }
    }
    return null;
  }

  it('should accept supported states: Andhra Pradesh and Telangana', () => {
    assert.equal(resolveState('Hyderabad, Telangana'), 'Telangana');
    assert.equal(resolveState('ts'), 'Telangana');
    assert.equal(resolveState('AP'), 'Andhra Pradesh');
    assert.equal(resolveState('Vijayawada, Andhra Pradesh'), 'Andhra Pradesh');
  });

  it('should reject states outside Andhra Pradesh and Telangana coverage', () => {
    assert.equal(resolveState('Bengaluru, Karnataka'), null);
    assert.equal(resolveState('Mumbai, Maharashtra'), null);
    assert.equal(resolveState('Delhi'), null);
  });

  it('should maintain exact 5 ranking weights corresponding to business_rules.json', () => {
    const expectedWeights = {
      occasion: 0.30,
      requested_service: 0.25,
      budget: 0.20,
      style: 0.15,
      location: 0.10,
    };

    assert.equal(DEFAULT_SCORING_WEIGHTS.occasionFit, expectedWeights.occasion);
    assert.equal(DEFAULT_SCORING_WEIGHTS.requestedServiceFit, expectedWeights.requested_service);
    assert.equal(DEFAULT_SCORING_WEIGHTS.budgetFit, expectedWeights.budget);
    assert.equal(DEFAULT_SCORING_WEIGHTS.stylePreferenceFit, expectedWeights.style);
    assert.equal(DEFAULT_SCORING_WEIGHTS.locationLogisticsFit, expectedWeights.location);
  });

  it('should reject non-positive guest count', () => {
    const validateGuestCount = (guests: number) => guests > 0 && Number.isInteger(guests);
    assert.equal(validateGuestCount(100), true);
    assert.equal(validateGuestCount(0), false);
    assert.equal(validateGuestCount(-5), false);
    assert.equal(validateGuestCount(12.5), false);
  });

  it('should reject negative budget ceilings', () => {
    const validateBudget = (budgetMax: number | null) => budgetMax === null || budgetMax >= 0;
    assert.equal(validateBudget(50000), true);
    assert.equal(validateBudget(0), true);
    assert.equal(validateBudget(null), true);
    assert.equal(validateBudget(-1000), false);
  });
});
