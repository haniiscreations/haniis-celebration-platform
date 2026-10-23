export type BudgetInput =
  | { type: 'exact'; amount: number }
  | { type: 'approximate'; amount: number }
  | { type: 'range'; min: number; max: number }
  | { type: 'flexible' }
  | { type: 'unknown' };
