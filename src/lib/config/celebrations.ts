export interface CelebrationType {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  keywords: string[];
  serviceIds: string[];
}

export const CELEBRATION_TYPES: CelebrationType[] = [
  { id: 'wedding', name: 'Wedding', description: 'Complete wedding planning and execution', icon: '💍', image: '/images/celebrations/wedding.jpg', keywords: ['marriage', 'nuptials', 'matrimony'], serviceIds: ['wedding-planning', 'wedding-decoration', 'mandap-decoration', 'bridal-outfits', 'groom-outfits', 'bridal-makeup', 'candid-photography', 'videography', 'catering'] },
  { id: 'engagement', name: 'Engagement', description: 'Ring ceremony and celebration', icon: '💎', image: '/images/celebrations/engagement.jpg', keywords: ['ring ceremony', 'roka', 'sagayi'], serviceIds: ['complete-event-planning', 'stage-decoration', 'floral-decoration', 'theme-decoration', 'party-makeup', 'candid-photography', 'videography', 'catering'] },
  { id: 'reception', name: 'Reception', description: 'Post-wedding celebration', icon: '🥂', image: '/images/celebrations/reception.jpg', keywords: ['wedding reception', 'party'], serviceIds: ['event-coordination', 'stage-decoration', 'floral-decoration', 'singers', 'djs', 'party-makeup', 'event-photography', 'videography', 'catering'] },
  { id: 'birthday', name: 'Birthday', description: 'Birthday parties for all ages', icon: '🎂', image: '/images/celebrations/birthday.jpg', keywords: ['birthday party', 'kids birthday', 'milestone birthday'], serviceIds: ['complete-event-planning', 'birthday-decoration', 'balloon-decoration', 'theme-decoration', 'kids-entertainment', 'games', 'party-makeup', 'event-photography', 'catering', 'return-gifts'] },
  { id: 'baby-shower', name: 'Baby Shower', description: 'Welcoming the new arrival', icon: '🍼', image: '/images/celebrations/baby-shower.jpg', keywords: ['godh bharai', 'seemantham'], serviceIds: ['event-coordination', 'floral-decoration', 'theme-decoration', 'catering', 'event-photography', 'return-gifts', 'invitations'] },
  { id: 'housewarming', name: 'Housewarming', description: 'New home celebration', icon: '🏠', image: '/images/celebrations/housewarming.jpg', keywords: ['gruhapravesam', 'house warming'], serviceIds: ['event-coordination', 'venue-coordination', 'floral-decoration', 'customized-requirements', 'catering', 'traditional-photography', 'invitations'] },
  { id: 'anniversary', name: 'Anniversary', description: 'Celebrating years of togetherness', icon: '❤️', image: '/images/celebrations/anniversary.jpg', keywords: ['wedding anniversary', 'jubilee'], serviceIds: ['complete-event-planning', 'stage-decoration', 'floral-decoration', 'theme-decoration', 'singers', 'party-makeup', 'candid-photography', 'videography', 'catering'] },
  { id: 'corporate-event', name: 'Corporate Event', description: 'Professional corporate gatherings', icon: '🏢', image: '/images/celebrations/corporate-event.jpg', keywords: ['business event', 'conference', 'seminar'], serviceIds: ['corporate-event-management', 'venue-coordination', 'event-execution', 'stage-decoration', 'anchors', 'sound-lighting', 'event-photography', 'catering', 'invitations'] },
  { id: 'school-college-event', name: 'School/College Event', description: 'Educational institution events', icon: '🎓', image: '/images/celebrations/school-college-event.jpg', keywords: ['annual day', 'fest', 'farewell'], serviceIds: ['complete-event-planning', 'stage-decoration', 'anchors', 'djs', 'games', 'kids-entertainment', 'event-photography', 'videography', 'catering'] },
  { id: 'festival', name: 'Festival', description: 'Traditional and cultural festivals', icon: '🪔', image: '/images/celebrations/festival.jpg', keywords: ['diwali', 'holi', 'dussehra'], serviceIds: ['event-coordination', 'festival-decoration', 'floral-decoration', 'singers', 'artists', 'stalls', 'event-photography', 'catering'] },
  { id: 'religious-event', name: 'Religious Event', description: 'Pujas and religious ceremonies', icon: '🕉️', image: '/images/celebrations/religious-event.jpg', keywords: ['puja', 'homam', 'katha'], serviceIds: ['event-coordination', 'venue-coordination', 'floral-decoration', 'customized-requirements', 'traditional-photography', 'catering', 'invitations'] },
  { id: 'private-party', name: 'Private Party', description: 'Exclusive private gatherings', icon: '🎉', image: '/images/celebrations/private-party.jpg', keywords: ['get together', 'cocktail party'], serviceIds: ['event-coordination', 'theme-decoration', 'djs', 'singers', 'games', 'party-makeup', 'event-photography', 'catering', 'sound-lighting'] },
  { id: 'custom-celebration', name: 'Custom Celebration', description: 'Tailor-made celebration for any occasion', icon: '✨', image: '/images/celebrations/custom-celebration.jpg', keywords: ['custom', 'unique'], serviceIds: ['complete-event-planning', 'customized-requirements', 'theme-decoration', 'artists', 'event-photography', 'catering', 'invitations'] },
];
