import { BudgetInput } from '../types/budget';
import { formatCurrency } from './format';

export function formatBudget(budget: BudgetInput | undefined): string {
  if (!budget) return 'Not specified';
  
  switch (budget.type) {
    case 'exact':
      return formatCurrency(budget.amount);
    case 'approximate':
      return `~${formatCurrency(budget.amount)}`;
    case 'range':
      return `${formatCurrency(budget.min)} - ${formatCurrency(budget.max)}`;
    case 'flexible':
      return 'Flexible';
    case 'unknown':
      return 'To be decided';
    default:
      return 'Not specified';
  }
}

export function getBudgetRange(budget: BudgetInput | undefined): { min?: number; max?: number } | null {
  if (!budget) return null;

  switch (budget.type) {
    case 'exact':
      return { min: budget.amount, max: budget.amount };
    case 'approximate':
      return { min: budget.amount * 0.9, max: budget.amount * 1.1 };
    case 'range':
      return { min: budget.min, max: budget.max };
    default:
      return null;
  }
}

export function isBudgetProvided(budget: BudgetInput | undefined): boolean {
  if (!budget) return false;
  return ['exact', 'approximate', 'range'].includes(budget.type);
}

export function parseBudgetAmount(input: string): number | null {
  const cleaned = input.replace(/[^\d.]/g, '');
  const amount = parseFloat(cleaned);
  return isNaN(amount) ? null : amount;
}
