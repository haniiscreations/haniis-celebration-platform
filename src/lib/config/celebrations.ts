export interface CelebrationType {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  keywords: string[];
}

export const CELEBRATION_TYPES: CelebrationType[] = [
  { id: 'wedding', name: 'Wedding', description: 'Complete wedding planning and execution', icon: '💍', image: '/images/celebrations/wedding.jpg', keywords: ['marriage', 'nuptials', 'matrimony'] },
  { id: 'engagement', name: 'Engagement', description: 'Ring ceremony and celebration', icon: '💎', image: '/images/celebrations/engagement.jpg', keywords: ['ring ceremony', 'roka', 'sagayi'] },
  { id: 'reception', name: 'Reception', description: 'Post-wedding celebration', icon: '🥂', image: '/images/celebrations/reception.jpg', keywords: ['wedding reception', 'party'] },
  { id: 'birthday', name: 'Birthday', description: 'Birthday parties for all ages', icon: '🎂', image: '/images/celebrations/birthday.jpg', keywords: ['birthday party', 'kids birthday', 'milestone birthday'] },
  { id: 'baby-shower', name: 'Baby Shower', description: 'Welcoming the new arrival', icon: '🍼', image: '/images/celebrations/baby-shower.jpg', keywords: ['godh bharai', 'seemantham'] },
  { id: 'housewarming', name: 'Housewarming', description: 'New home celebration', icon: '🏠', image: '/images/celebrations/housewarming.jpg', keywords: ['gruhapravesam', 'house warming'] },
  { id: 'anniversary', name: 'Anniversary', description: 'Celebrating years of togetherness', icon: '❤️', image: '/images/celebrations/anniversary.jpg', keywords: ['wedding anniversary', 'jubilee'] },
  { id: 'corporate-event', name: 'Corporate Event', description: 'Professional corporate gatherings', icon: '🏢', image: '/images/celebrations/corporate-event.jpg', keywords: ['business event', 'conference', 'seminar'] },
  { id: 'school-college-event', name: 'School/College Event', description: 'Educational institution events', icon: '🎓', image: '/images/celebrations/school-college-event.jpg', keywords: ['annual day', 'fest', 'farewell'] },
  { id: 'festival', name: 'Festival', description: 'Traditional and cultural festivals', icon: '🪔', image: '/images/celebrations/festival.jpg', keywords: ['diwali', 'holi', 'dussehra'] },
  { id: 'religious-event', name: 'Religious Event', description: 'Pujas and religious ceremonies', icon: '🕉️', image: '/images/celebrations/religious-event.jpg', keywords: ['puja', 'homam', 'katha'] },
  { id: 'private-party', name: 'Private Party', description: 'Exclusive private gatherings', icon: '🎉', image: '/images/celebrations/private-party.jpg', keywords: ['get together', 'cocktail party'] },
  { id: 'custom-celebration', name: 'Custom Celebration', description: 'Tailor-made celebration for any occasion', icon: '✨', image: '/images/celebrations/custom-celebration.jpg', keywords: ['custom', 'unique'] },
];

