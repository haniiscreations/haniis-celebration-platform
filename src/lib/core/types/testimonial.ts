export interface Testimonial {
  id: string;
  customerName: string;
  photo?: string;
  review: string;
  eventType: string;
  rating: number; // 1-5
}
