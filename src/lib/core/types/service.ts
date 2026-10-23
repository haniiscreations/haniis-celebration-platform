/**
 * ServiceCategoryData — the data shape for a service category object.
 * Note: The ServiceCategory *enum* (enums/service-category.ts) uses the same base name
 * but is the canonical identifier for category slugs. This interface is renamed to avoid
 * the duplicate export ambiguity in the barrel re-export.
 */
export interface ServiceCategoryData {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  imageUrl?: string;
  keywords: string[];
  isActive?: boolean;
  compatibleOccasions?: string[];
  styles?: string[];
  priceMin?: number | null;
  priceMax?: number | null;
  priceBasis?: string;
  capacityMin?: number | null;
  capacityMax?: number | null;
  serviceLocations?: string[];
  availabilityStatus?: string;
  availableDates?: string[];
  dataStatus?: string;
}

