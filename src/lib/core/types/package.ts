export interface CelebrationPackage {
  id: string;
  name: string;
  positioning: string;
  startingPrice: number;
  priceFormatted: string;
  description: string;
  inclusions: string[];
  defaultOccasion: string;
  serviceIds: string[];
  ctaText: string;
  isFeatured?: boolean;
  accentClass?: string;
  imageUrl?: string;
  // Optional backward compatibility
  price?: number;
  services?: string[];
}
