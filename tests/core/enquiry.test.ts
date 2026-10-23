import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EnquirySchema, generateEnquiryId } from '../../src/lib/core/index.js';

describe('Enquiry Schema Validation & ID Generation', () => {
  it('should accept valid enquiry data with Indian mobile number', () => {
    const validData = {
      customerName: 'Priya Sharma',
      phone: '9876543210',
      email: 'priya@example.com',
      eventType: 'wedding',
      location: 'Hyderabad',
      selectedServices: ['srv-wedding-decor'],
      budget: { type: 'exact' as const, amount: 200000 },
    };

    const parsed = EnquirySchema.safeParse(validData);
    assert.ok(parsed.success, 'Valid enquiry must pass validation');
  });

  it('should reject invalid phone numbers', () => {
    const invalidPhoneData = {
      customerName: 'Priya Sharma',
      phone: '12345', // Too short
      eventType: 'wedding',
      selectedServices: [],
    };

    const parsed = EnquirySchema.safeParse(invalidPhoneData);
    assert.ok(!parsed.success, 'Short phone number must be rejected');
  });

  it('should reject numbers not starting with 6-9 in India', () => {
    const nonIndianStart = {
      customerName: 'Priya Sharma',
      phone: '2345678901', // Starts with 2
      eventType: 'wedding',
      selectedServices: [],
    };

    const parsed = EnquirySchema.safeParse(nonIndianStart);
    assert.ok(!parsed.success, 'Phone numbers not starting with 6-9 must fail');
  });

  it('should generate human-readable enquiry IDs formatted as HAN-YYYYMMDD-XXXX', () => {
    const id = generateEnquiryId();
    assert.ok(/^HAN-\d{8}-[A-Z0-9]{4}$/.test(id), `Generated ID ${id} must match format HAN-YYYYMMDD-XXXX`);
  });
});
