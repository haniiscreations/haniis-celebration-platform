import { QuotationItem } from '@haniis/core';

export interface QuotationCalculation {
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  taxAmount: number;
  total: number;
}

export function calculateQuotationTotal(
  items: QuotationItem[],
  discountPercentage: number = 0,
  taxRate: number = 0 // typically 18% for GST
): QuotationCalculation {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  
  const discountAmount = (subtotal * discountPercentage) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * taxRate) / 100;
  const total = taxableAmount + taxAmount;

  return {
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    total
  };
}

export function calculateBalance(total: number, advancePaid: number): number {
  return Math.max(0, total - advancePaid);
}
