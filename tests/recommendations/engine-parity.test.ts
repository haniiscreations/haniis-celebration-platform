import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BUSINESS_RULES,
  recommendServices,
  budgetSummary,
} from '../../src/features/recommendations/engine.js';
import { CatalogueServiceItem, EnginePlanningRequest } from '../../src/features/recommendations/types.js';


// Exact demo catalog from illustrative_demo_catalog.csv
const DEMO_CATALOGUE: CatalogueServiceItem[] = [
  {
    service_id: 'DEMO_001',
    service_name: 'Illustrative Birthday Decoration',
    category: 'decoration',
    compatible_occasions: 'birthday',
    styles: 'elegant|modern',
    price_min: 20000,
    price_max: 35000,
    price_basis: 'per_event',
    capacity_min: 10,
    capacity_max: 200,
    service_locations: 'Andhra Pradesh|Telangana',
    availability_status: 'unknown',
    available_dates: '',
    inclusions: 'Demo decoration package',
    data_status: 'sample',
  },
  {
    service_id: 'DEMO_002',
    service_name: 'Illustrative Event Photography',
    category: 'photography',
    compatible_occasions: 'birthday|wedding|engagement',
    styles: 'elegant|traditional',
    price_min: 15000,
    price_max: 25000,
    price_basis: 'per_event',
    capacity_min: 1,
    capacity_max: 500,
    service_locations: 'Andhra Pradesh|Telangana',
    availability_status: 'available',
    available_dates: '',
    inclusions: 'Demo photography package',
    data_status: 'sample',
  },
  {
    service_id: 'DEMO_003',
    service_name: 'Illustrative Wedding Stage',
    category: 'decoration',
    compatible_occasions: 'wedding|reception',
    styles: 'traditional',
    price_min: 60000,
    price_max: 90000,
    price_basis: 'per_event',
    capacity_min: 50,
    capacity_max: 600,
    service_locations: 'Andhra Pradesh|Telangana',
    availability_status: 'available',
    available_dates: '',
    inclusions: 'Demo wedding stage',
    data_status: 'sample',
  },
  {
    service_id: 'DEMO_004',
    service_name: 'Illustrative Catering',
    category: 'catering',
    compatible_occasions: 'birthday|wedding',
    styles: 'modern|traditional',
    price_min: null,
    price_max: null,
    price_basis: 'quotation',
    capacity_min: 50,
    capacity_max: 500,
    service_locations: 'Andhra Pradesh|Telangana',
    availability_status: 'unknown',
    available_dates: '',
    inclusions: 'Demo catering service',
    data_status: 'sample',
  },
];

const REQ: EnginePlanningRequest = {
  state: 'Telangana',
  city: 'Hyderabad',
  occasion: 'birthday',
  guest_count: 100,
  budget_max: 100000,
  preferred_style: ['elegant'],
  requested_services: ['decoration'],
  event_date: '2027-01-10',
};

describe('TypeScript - Python 1:1 Parity Tests (test_recommendations.py equivalent)', () => {
  it('test_telanga: should return ok status for valid Telangana request', () => {
    const res = recommendServices(REQ, DEMO_CATALOGUE, DEFAULT_BUSINESS_RULES, 5, true);
    assert.equal(res.status, 'ok');
  });

  it('test_andhra: should return ok status for AP alias and city', () => {
    const res = recommendServices(
      { ...REQ, state: 'AP', city: 'Vijayawada' },
      DEMO_CATALOGUE,
      DEFAULT_BUSINESS_RULES,
      5,
      true
    );
    assert.equal(res.status, 'ok');
  });

  it('test_outside: should return outside_coverage for Karnataka/Bengaluru', () => {
    const res = recommendServices(
      { ...REQ, state: 'Karnataka', city: 'Bengaluru' },
      DEMO_CATALOGUE,
      DEFAULT_BUSINESS_RULES,
      5,
      true
    );
    assert.equal(res.status, 'outside_coverage');
    assert.deepEqual(res.recommendations, []);
  });

  it('test_missing_city: should return needs_location if city is missing', () => {
    const res = recommendServices(
      { ...REQ, city: '' },
      DEMO_CATALOGUE,
      DEFAULT_BUSINESS_RULES
    );
    assert.equal(res.status, 'needs_location');
  });

  it('test_ambiguous_state: should return outside_coverage for unknown state', () => {
    const res = recommendServices(
      { ...REQ, state: 'unknown' },
      DEMO_CATALOGUE,
      DEFAULT_BUSINESS_RULES
    );
    assert.equal(res.status, 'outside_coverage');
  });

  it('test_occasion: should exclude DEMO_003 (wedding-only) for birthday occasion', () => {
    const res = recommendServices(REQ, DEMO_CATALOGUE, DEFAULT_BUSINESS_RULES, 5, true);
    const hasWeddingOnly = res.recommendations.some((x) => x.service_id === 'DEMO_003');
    assert.equal(hasWeddingOnly, false);
  });

  it('test_capacity: should return empty recommendations when guest count exceeds all capacity_max', () => {
    const res = recommendServices(
      { ...REQ, guest_count: 1000 },
      DEMO_CATALOGUE,
      DEFAULT_BUSINESS_RULES,
      5,
      true
    );
    assert.deepEqual(res.recommendations, []);
  });

  it('test_budget: should exclude DEMO_001 if budget is lower than minimum price', () => {
    const res = recommendServices(
      { ...REQ, budget_max: 1000 },
      DEMO_CATALOGUE,
      DEFAULT_BUSINESS_RULES,
      5,
      true
    );
    const hasDemo1 = res.recommendations.some((x) => x.service_id === 'DEMO_001');
    assert.equal(hasDemo1, false);
  });

  it('test_unverified_not_live: should exclude unverified sample services when allow_sample is false', () => {
    const res = recommendServices(REQ, DEMO_CATALOGUE, DEFAULT_BUSINESS_RULES);
    assert.deepEqual(res.recommendations, []);
  });

  it('test_unknown_price: should include "Quotation required" in pending confirmations when price basis is quotation', () => {
    const res = recommendServices(REQ, DEMO_CATALOGUE, DEFAULT_BUSINESS_RULES, 5, true);
    const hasQuotationWarning = res.recommendations.some((x) =>
      x.confirmations.join(' ').includes('Quotation required')
    );
    assert.equal(hasQuotationWarning, true);
  });

  it('test_budget_summary: should return incomplete when not all services have verified price_max', () => {
    const res = recommendServices(REQ, DEMO_CATALOGUE, DEFAULT_BUSINESS_RULES, 5, true);
    const summary = budgetSummary(res, 100000);
    assert.equal(summary.complete, false);
  });
});
