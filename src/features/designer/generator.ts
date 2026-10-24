import { CelebrationBlueprint, BudgetInput } from '@haniis/core';

export interface CelebrationDesignerState {
  celebrationType: string;
  date?: string | Date;
  location?: string;
  guestCount?: number;
  budget?: BudgetInput;
  selectedServices: string[];
  recommendedAssets: any[];
  packageId?: string;
  packageName?: string;
  packageStartingPrice?: number;
}

export function generateBlueprint(state: CelebrationDesignerState): CelebrationBlueprint {
  return {
    celebrationType: state.celebrationType,
    date: state.date,
    location: state.location,
    guestCount: state.guestCount,
    budget: state.budget,
    selectedServices: state.selectedServices,
    recommendations: state.recommendedAssets,
    packageId: state.packageId,
    packageName: state.packageName,
    packageStartingPrice: state.packageStartingPrice,
  };
}
