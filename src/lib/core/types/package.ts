export interface CelebrationPackage {
  id: string;
  name: string;
  description: string;
  services: string[];
  imageUrl?: string;
  price: number;
  isFeatured: boolean;
}
