import { z } from 'zod';
import { BudgetSchema } from './enquiry';

export const Step1Schema = z.object({
  celebrationType: z.string().min(1, 'Celebration type is required')
});

export const Step2Schema = z.object({
  date: z.union([z.string(), z.date()]).optional(),
  location: z.string().min(1, 'Location is required')
});

export const Step3Schema = z.object({
  guestCount: z.number().int().positive('Guest count must be positive').optional()
});

export const Step4Schema = z.object({
  budget: BudgetSchema
});

export const Step5Schema = z.object({
  selectedServices: z.array(z.string()).min(1, 'Select at least one service')
});
