import { z } from 'zod';

export const BudgetSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('exact'), amount: z.number().positive() }),
  z.object({ type: z.literal('approximate'), amount: z.number().positive() }),
  z.object({ type: z.literal('range'), min: z.number().positive(), max: z.number().positive() }),
  z.object({ type: z.literal('flexible') }),
  z.object({ type: z.literal('unknown') })
]);

export const EnquirySchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian phone number'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  whatsapp: z.string().regex(/^[6-9]\d{9}$/, 'Invalid WhatsApp number').optional().or(z.literal('')),
  eventType: z.string().min(1, 'Event type is required'),
  eventDate: z.union([z.string(), z.date()]).optional(),
  dateFlexible: z.boolean().optional(),
  location: z.string().optional(),
  city: z.string().optional(),
  guestCount: z.number().int().positive().optional(),
  budget: BudgetSchema.optional(),
  selectedServices: z.array(z.string()).default([]),
  packageId: z.string().optional(),
  packageName: z.string().optional(),
  packageStartingPrice: z.number().optional(),
  requirements: z.string().optional(),
  notes: z.string().optional(),
  enquiryType: z.enum(['celebration', 'foundation']).optional().default('celebration'),
  preferredContact: z.enum(['phone', 'whatsapp', 'email']).optional().default('phone'),
  privacyConsent: z.boolean().optional(),
  marketingConsent: z.boolean().optional(),
});

export type EnquiryInput = z.infer<typeof EnquirySchema>;
