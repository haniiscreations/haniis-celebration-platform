import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PACKAGES,
  getPackageById,
  recommendPackageForRequest,
  SERVICES,
} from '../../src/lib/config/index.js';
import { EnquirySchema } from '../../src/lib/core/index.js';

describe('Haniis Celebration Packages & Model Recommendation', () => {
  it('should have exactly the 3 approved flyer packages with exact starting prices and positioning', () => {
    assert.strictEqual(PACKAGES.length, 3, 'Must define exactly 3 packages from flyer');

    const [essential, celebration, premium] = PACKAGES;

    // Package 1 — Essential Package
    assert.strictEqual(essential.id, 'essential');
    assert.strictEqual(essential.name, 'Essential Package');
    assert.strictEqual(essential.positioning, 'For Small Functions');
    assert.strictEqual(essential.startingPrice, 75000);
    assert.strictEqual(essential.priceFormatted, '₹75,000');
    assert.strictEqual(essential.ctaText, 'Choose Essential');
    assert.deepStrictEqual(essential.inclusions, [
      'Basic event planning',
      'Venue assistance',
      'Simple décor',
      'Standard catering',
      'Basic photography',
    ]);

    // Package 2 — Celebration Package
    assert.strictEqual(celebration.id, 'celebration');
    assert.strictEqual(celebration.name, 'Celebration Package');
    assert.strictEqual(celebration.positioning, 'For Birthdays, Engagements and Family Events');
    assert.strictEqual(celebration.startingPrice, 150000);
    assert.strictEqual(celebration.priceFormatted, '₹1,50,000');
    assert.strictEqual(celebration.ctaText, 'Choose Celebration');
    assert.deepStrictEqual(celebration.inclusions, [
      'Event planning and coordination',
      'Theme décor',
      'Customised catering',
      'Photography and videography',
      'Entertainment and games',
    ]);

    // Package 3 — Premium Complete Package
    assert.strictEqual(premium.id, 'premium');
    assert.strictEqual(premium.name, 'Premium Complete Package');
    assert.strictEqual(premium.positioning, 'For Weddings and Large Events');
    assert.strictEqual(premium.startingPrice, 350000);
    assert.strictEqual(premium.priceFormatted, '₹3,50,000');
    assert.strictEqual(premium.ctaText, 'Choose Premium');
    assert.deepStrictEqual(premium.inclusions, [
      'Complete event management',
      'Premium venue and décor',
      'Custom-designed outfits',
      'Bridal makeup and styling',
      'Premium catering',
      'Photography and videography',
      'Celebrity artists and entertainment',
      'On-site coordination',
    ]);
  });

  it('should map package service IDs to verified catalogue services', () => {
    const validServiceIds = new Set(SERVICES.map((s) => s.id));

    for (const pkg of PACKAGES) {
      assert.ok(pkg.serviceIds.length > 0, `${pkg.name} must have service IDs`);
      for (const serviceId of pkg.serviceIds) {
        assert.ok(
          validServiceIds.has(serviceId),
          `Service ID '${serviceId}' in package '${pkg.name}' must exist in SERVICES catalogue`
        );
      }
    }
  });

  it('should resolve packages by id or alias with getPackageById', () => {
    assert.strictEqual(getPackageById('essential')?.id, 'essential');
    assert.strictEqual(getPackageById('essential-package')?.id, 'essential');
    assert.strictEqual(getPackageById('celebration')?.id, 'celebration');
    assert.strictEqual(getPackageById('premium')?.id, 'premium');
    assert.strictEqual(getPackageById('unknown-id'), undefined);
  });

  it('should recommend Premium Complete Package for weddings or budgets >= ₹3,50,000', () => {
    const recWedding = recommendPackageForRequest({ occasion: 'wedding', budgetAmount: 200000 });
    assert.strictEqual(recWedding.package.id, 'premium');
    assert.ok(recWedding.rationale.length > 0);

    const recHighBudget = recommendPackageForRequest({ occasion: 'birthday', budgetAmount: 400000 });
    assert.strictEqual(recHighBudget.package.id, 'premium');
  });

  it('should recommend Essential Package for intimate functions or budgets < ₹1,50,000', () => {
    const recLowBudget = recommendPackageForRequest({ occasion: 'birthday', budgetAmount: 100000 });
    assert.strictEqual(recLowBudget.package.id, 'essential');

    const recIntimate = recommendPackageForRequest({
      occasion: 'private-party',
      guestCount: 50,
      budgetAmount: 120000,
    });
    assert.strictEqual(recIntimate.package.id, 'essential');
  });

  it('should recommend Celebration Package for birthdays, engagements, or mid-tier budgets', () => {
    const recBirthday = recommendPackageForRequest({ occasion: 'birthday', budgetAmount: 200000 });
    assert.strictEqual(recBirthday.package.id, 'celebration');

    const recEngagement = recommendPackageForRequest({ occasion: 'engagement', budgetAmount: 250000 });
    assert.strictEqual(recEngagement.package.id, 'celebration');
  });

  it('should validate enquiry payloads with package selection snapshot', () => {
    const validWithPackage = {
      customerName: 'Rohit Verma',
      phone: '9123456789',
      eventType: 'wedding',
      packageId: 'premium',
      packageName: 'Premium Complete Package',
      packageStartingPrice: 350000,
      selectedServices: ['wedding-planning', 'wedding-decoration'],
    };

    const parsed = EnquirySchema.safeParse(validWithPackage);
    assert.ok(parsed.success, 'Enquiry with package details must be valid');
    if (parsed.success) {
      assert.strictEqual(parsed.data.packageId, 'premium');
      assert.strictEqual(parsed.data.packageName, 'Premium Complete Package');
      assert.strictEqual(parsed.data.packageStartingPrice, 350000);
    }
  });
});
