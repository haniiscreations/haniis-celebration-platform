import { BudgetInput } from '@haniis/core';

export interface NormalizedBudget {
  min: number;
  max: number;
  isFlexible: boolean;
}

export interface BudgetAllocation {
  serviceId: string;
  minAmount: number;
  maxAmount: number;
  percentageOfTotal: number;
}

export function normalizeBudget(input: BudgetInput): NormalizedBudget | null {
  switch (input.type) {
    case 'exact':
      return { min: input.amount, max: input.amount, isFlexible: false };
    case 'approximate':
      return { min: input.amount * 0.9, max: input.amount * 1.1, isFlexible: true };
    case 'range':
      return { min: input.min, max: input.max, isFlexible: false };
    case 'flexible':
    case 'unknown':
      return null;
  }
}

export function suggestBudgetAllocation(
  budget: BudgetInput,
  serviceIds: string[]
): BudgetAllocation[] | null {
  const normalized = normalizeBudget(budget);
  if (!normalized || serviceIds.length === 0) return null;

  // Simple equal split for demonstration purposes
  const percentage = 100 / serviceIds.length;
  
  return serviceIds.map(serviceId => ({
    serviceId,
    minAmount: (normalized.min * percentage) / 100,
    maxAmount: (normalized.max * percentage) / 100,
    percentageOfTotal: percentage
  }));
}
