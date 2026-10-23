export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  caption?: string;
  isFeatured: boolean;
  order: number;
}
