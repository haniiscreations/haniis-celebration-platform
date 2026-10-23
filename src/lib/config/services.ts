export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  keywords: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'event-management', name: 'Event Management', description: 'Complete end-to-end event planning and execution', icon: '📋', image: '/images/services/event-management.jpg' },
  { id: 'decoration', name: 'Decoration', description: 'Beautiful setups and thematic decorations', icon: '✨', image: '/images/services/decoration.jpg' },
  { id: 'entertainment', name: 'Entertainment', description: 'Engaging activities and performances', icon: '🎭', image: '/images/services/entertainment.jpg' },
  { id: 'designer-studio', name: 'Designer Studio', description: 'Custom outfits and styling', icon: '👗', image: '/images/services/designer-studio.jpg' },
  { id: 'makeup-beauty', name: 'Makeup & Beauty', description: 'Professional makeup and grooming', icon: '💄', image: '/images/services/makeup-beauty.jpg' },
  { id: 'photography', name: 'Photography', description: 'Capturing your special moments', icon: '📸', image: '/images/services/photography.jpg' },
  { id: 'other-services', name: 'Other Services', description: 'Additional services for your celebration', icon: '🎁', image: '/images/services/other-services.jpg' }
];


export const SERVICES: Service[] = [
  // Event Management
  { id: 'complete-event-planning', categoryId: 'event-management', name: 'Complete event planning', description: 'End-to-end planning', keywords: ['full planning'] },
  { id: 'event-coordination', categoryId: 'event-management', name: 'Event coordination', description: 'Day-of coordination', keywords: ['coordination'] },
  { id: 'venue-coordination', categoryId: 'event-management', name: 'Venue coordination', description: 'Managing venue logistics', keywords: ['venue', 'logistics'] },
  { id: 'event-execution', categoryId: 'event-management', name: 'Event execution', description: 'Executing the planned event', keywords: ['execution'] },
  { id: 'wedding-planning', categoryId: 'event-management', name: 'Wedding planning', description: 'Specialized wedding planning', keywords: ['wedding'] },
  { id: 'corporate-event-management', categoryId: 'event-management', name: 'Corporate event management', description: 'Managing corporate events', keywords: ['corporate'] },
  
  // Decoration
  { id: 'wedding-decoration', categoryId: 'decoration', name: 'Wedding decoration', description: 'Decor for weddings', keywords: ['wedding decor'] },
  { id: 'birthday-decoration', categoryId: 'decoration', name: 'Birthday decoration', description: 'Decor for birthdays', keywords: ['birthday decor'] },
  { id: 'stage-decoration', categoryId: 'decoration', name: 'Stage decoration', description: 'Main stage setups', keywords: ['stage'] },
  { id: 'mandap-decoration', categoryId: 'decoration', name: 'Mandap decoration', description: 'Traditional mandap decor', keywords: ['mandap'] },
  { id: 'balloon-decoration', categoryId: 'decoration', name: 'Balloon decoration', description: 'Creative balloon setups', keywords: ['balloons'] },
  { id: 'floral-decoration', categoryId: 'decoration', name: 'Floral decoration', description: 'Fresh and artificial flower decor', keywords: ['flowers', 'floral'] },
  { id: 'theme-decoration', categoryId: 'decoration', name: 'Theme decoration', description: 'Custom theme-based decor', keywords: ['theme'] },
  { id: 'festival-decoration', categoryId: 'decoration', name: 'Festival decoration', description: 'Decor for festive occasions', keywords: ['festival'] },

  // Entertainment
  { id: 'anchors', categoryId: 'entertainment', name: 'Anchors', description: 'Professional event hosts', keywords: ['host', 'emcee'] },
  { id: 'djs', categoryId: 'entertainment', name: 'DJs', description: 'Professional DJs', keywords: ['music', 'disc jockey'] },
  { id: 'singers', categoryId: 'entertainment', name: 'Singers', description: 'Live singing performances', keywords: ['vocalist', 'live music'] },
  { id: 'music-bands', categoryId: 'entertainment', name: 'Music bands', description: 'Live band performances', keywords: ['live band'] },
  { id: 'celebrity-appearances', categoryId: 'entertainment', name: 'Celebrity appearances', description: 'Invite celebrities', keywords: ['celeb', 'guest'] },
  { id: 'magic-shows', categoryId: 'entertainment', name: 'Magic shows', description: 'Magician performances', keywords: ['magician'] },
  { id: 'games', categoryId: 'entertainment', name: 'Games', description: 'Interactive games and activities', keywords: ['fun', 'activities'] },
  { id: 'kids-entertainment', categoryId: 'entertainment', name: 'Kids entertainment', description: 'Special activities for kids', keywords: ['kids', 'children'] },
  { id: 'chocolate-fountain', categoryId: 'entertainment', name: 'Chocolate fountain', description: 'Chocolate fountain setup', keywords: ['chocolate', 'dessert'] },
  { id: 'mehendi', categoryId: 'entertainment', name: 'Mehendi', description: 'Professional henna artists', keywords: ['henna', 'mehndi'] },
  { id: 'tattoos', categoryId: 'entertainment', name: 'Tattoos', description: 'Temporary tattoo artists', keywords: ['temporary tattoo'] },
  { id: '3d-dolls', categoryId: 'entertainment', name: '3D dolls', description: 'Costumed characters', keywords: ['mascot', 'character'] },
  { id: 'magnet-photo-printing', categoryId: 'entertainment', name: 'Magnet photo printing', description: 'Instant photo magnets', keywords: ['photo booth', 'souvenir'] },

  // Designer Studio
  { id: 'bridal-outfits', categoryId: 'designer-studio', name: 'Bridal outfits', description: 'Custom bridal wear', keywords: ['bride', 'lehenga', 'saree'] },
  { id: 'groom-outfits', categoryId: 'designer-studio', name: 'Groom outfits', description: 'Custom groom wear', keywords: ['groom', 'sherwani'] },
  { id: 'suits', categoryId: 'designer-studio', name: 'Suuits', description: 'Tailored suits', keywords: ['suit', 'tuxedo'] },
  { id: 'sherwani', categoryId: 'designer-studio', name: 'Sherwani', description: 'Traditional sherwanis', keywords: ['traditional'] },
  { id: 'jodhpuri-suits', categoryId: 'designer-studio', name: 'Jodhpuri suits', description: 'Classic Jodhpuri suits', keywords: ['jodhpuri'] },
  { id: 'dhoti-kurta', categoryId: 'designer-studio', name: 'Dhoti kurta', description: 'Traditional dhoti kurta', keywords: ['dhoti', 'kurta'] },
  { id: 'kids-outfits', categoryId: 'designer-studio', name: 'Kids outfits', description: 'Custom wear for children', keywords: ['kids', 'children'] },
  { id: 'mother-daughter', categoryId: 'designer-studio', name: 'Mother-daughter combinations', description: 'Matching outfits', keywords: ['matching', 'twinning'] },
  { id: 'family-combinations', categoryId: 'designer-studio', name: 'Family combinations', description: 'Coordinated family outfits', keywords: ['coordinated', 'family'] },
  { id: 'customized-outfits', categoryId: 'designer-studio', name: 'Customized outfits', description: 'Made-to-order dresses', keywords: ['bespoke', 'tailor'] },
  { id: 'maggam-work', categoryId: 'designer-studio', name: 'Maggam work', description: 'Intricate embroidery', keywords: ['embroidery', 'maggam'] },
  { id: 'tanjavur-painting', categoryId: 'designer-studio', name: 'Tanjavur painting saree/blouse', description: 'Traditional painted attire', keywords: ['tanjavur', 'painting'] },

  // Makeup & Beauty
  { id: 'bridal-makeup', categoryId: 'makeup-beauty', name: 'Bridal makeup', description: 'Bridal makeup services', keywords: ['bride', 'makeup'] },
  { id: 'party-makeup', categoryId: 'makeup-beauty', name: 'Party makeup', description: 'Makeup for party guests', keywords: ['party', 'guest'] },
  { id: 'hair-styling', categoryId: 'makeup-beauty', name: 'Hair styling', description: 'Professional hair styling', keywords: ['hairdo', 'hairstylist'] },
  { id: 'beauty-services', categoryId: 'makeup-beauty', name: 'Beauty services', description: 'Pre-event beauty treatments', keywords: ['facial', 'spa'] },

  // Photography
  { id: 'candid-photography', categoryId: 'photography', name: 'Candid photography', description: 'Candid moments capture', keywords: ['candid'] },
  { id: 'traditional-photography', categoryId: 'photography', name: 'Traditional photography', description: 'Classic posed photography', keywords: ['traditional', 'posed'] },
  { id: 'videography', categoryId: 'photography', name: 'Videography', description: 'Event video coverage', keywords: ['video', 'film'] },
  { id: 'pre-wedding-photography', categoryId: 'photography', name: 'Pre-wedding photography', description: 'Pre-wedding shoots', keywords: ['pre-wedding', 'shoot'] },
  { id: 'event-photography', categoryId: 'photography', name: 'Event photography', description: 'General event coverage', keywords: ['event', 'coverage'] },

  // Other Services
  { id: 'catering', categoryId: 'other-services', name: 'Catering', description: 'Food and beverage services', keywords: ['food', 'dining'] },
  { id: 'invitations', categoryId: 'other-services', name: 'Invitations', description: 'Custom event invitations', keywords: ['cards', 'invites'] },
  { id: 'return-gifts', categoryId: 'other-services', name: 'Return gifts', description: 'Favors for guests', keywords: ['favors', 'gifts'] },
  { id: 'sound-lighting', categoryId: 'other-services', name: 'Sound & lighting', description: 'Audio-visual equipment', keywords: ['av', 'lights', 'pa system'] },
  { id: 'artists', categoryId: 'other-services', name: 'Artists', description: 'Specialty performers', keywords: ['performer', 'artist'] },
  { id: 'stalls', categoryId: 'other-services', name: 'Stalls', description: 'Food or activity stalls', keywords: ['booth', 'stall'] },
  { id: 'customized-requirements', categoryId: 'other-services', name: 'Customized celebration requirements', description: 'Specific bespoke needs', keywords: ['custom', 'special'] }
];
