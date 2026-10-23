export interface VisualAsset {
  id: string;
  url: string;
  occasion: string[];
  budgetRange?: { min: number; max: number };
  guestRange?: { min: number; max: number };
  style: string[];
  locationSuitability: string[];
  venueType: string[];
  season: string[];
  serviceCategory: string[];
  sceneType: string;
  visualTags: string[];
  aspectRatio: string;
  animationTreatment?: string;
  platformAvailability: string[];
}
