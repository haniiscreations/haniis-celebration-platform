import { z } from 'zod';

export const QuotationItemSchema = z.object({
  serviceId: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().nonnegative(),
  totalPrice: z.number().nonnegative()
});

export const QuotationSchema = z.object({
  leadId: z.string().min(1),
  items: z.array(QuotationItemSchema).min(1, 'At least one item is required'),
  discount: z.number().nonnegative().default(0),
  taxRate: z.number().nonnegative().default(0), // percentage
  validUntil: z.union([z.string(), z.date()]).optional()
});
