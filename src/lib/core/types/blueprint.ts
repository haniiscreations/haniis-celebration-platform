import { BudgetInput } from './budget';

export interface CelebrationBlueprint {
  celebrationType: string;
  date?: string | Date;
  location?: string;
  guestCount?: number;
  budget?: BudgetInput;
  selectedServices: string[];
  recommendations: any[]; // Or define a specific type for recommendations
  additionalRequirements?: string;
}
