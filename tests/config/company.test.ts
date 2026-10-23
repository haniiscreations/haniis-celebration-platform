import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { COMPANY_INFO, company } from '../../src/lib/config/company.js';

describe('Company Information & Approved Business Configuration', () => {
  it('should have exact approved legal and trade name', () => {
    assert.equal(COMPANY_INFO.name, 'Haniis Creations Pvt. Ltd.');
    assert.equal(COMPANY_INFO.legalName, 'Haniis Creations Pvt. Ltd.');
    assert.equal(company.name, 'Haniis Creations Pvt. Ltd.');
  });

  it('should have exact approved tagline', () => {
    assert.equal(COMPANY_INFO.tagline, 'One Stop Solution for Every Celebration');
  });

  it('should have exact approved email', () => {
    assert.equal(COMPANY_INFO.contact.email, 'haniiscreationspvtltd@gmail.com');
  });

  it('should provide approved dual phone numbers', () => {
    assert.equal(COMPANY_INFO.contact.primaryPhone, '+91 7799512357');
    assert.equal(COMPANY_INFO.contact.secondaryPhone, '+91 7674045621');
    assert.ok(COMPANY_INFO.contact.phones.includes('+91 7799512357'));
    assert.ok(COMPANY_INFO.contact.phones.includes('+91 7674045621'));
  });

  it('should have approved physical address at KPHB Colony, Hyderabad', () => {
    assert.equal(COMPANY_INFO.address.line1, 'HIG15, Ground floor, PHASE 9');
    assert.equal(COMPANY_INFO.address.area, 'KPHB Colony');
    assert.equal(COMPANY_INFO.address.city, 'Hyderabad');
    assert.equal(COMPANY_INFO.address.postalCode, '500085');
    assert.equal(
      COMPANY_INFO.address.formatted,
      'HIG15, Ground floor, PHASE 9, KPHB Colony, Hyderabad 500085, India.'
    );
  });

  it('should NOT contain placeholder phone or email anywhere in configuration', () => {
    const raw = JSON.stringify(COMPANY_INFO);
    assert.ok(!raw.includes('9999999999'), 'Must not contain placeholder phone 9999999999');
    assert.ok(!raw.includes('info@haniiscreations.com'), 'Must not contain old placeholder email');
  });

  it('should NOT expose unverified operating hours before owner confirmation', () => {
    assert.equal((COMPANY_INFO as any).operatingHours, undefined);
  });

  it('should have confirmed WhatsApp configuration resolving to an Indian mobile number', () => {
    const raw = COMPANY_INFO.contact.whatsapp || '';
    const digits = raw.replace(/[^0-9]/g, '');
    assert.ok(digits.length >= 10, 'WhatsApp digits must be at least 10');
    assert.ok(!digits.includes('9999999999'), 'Must not be placeholder');
    assert.ok(
      digits.includes('7799512357') || digits.includes('7674045621'),
      'Must resolve to one of the approved business phones'
    );
  });
});

