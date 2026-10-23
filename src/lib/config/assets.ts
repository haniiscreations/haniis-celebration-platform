export interface VisualAssetConfig {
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

export const SAMPLE_VISUAL_ASSETS: VisualAssetConfig[] = [
  // Weddings
  {
    id: 'va-wedding-royal-mandap',
    url: '/images/showcase/wedding-mandap.jpg',
    occasion: ['wedding'],
    budgetRange: { min: 200000, max: 2000000 },
    guestRange: { min: 100, max: 2000 },
    style: ['royal', 'traditional', 'grand'],
    locationSuitability: ['hyderabad', 'secunderabad', 'indoor', 'banquet-hall'],
    venueType: ['banquet-hall', 'convention-center', 'resort'],
    season: ['winter', 'summer', 'festive'],
    serviceCategory: ['decoration', 'event-management', 'photography'],
    sceneType: 'stage',
    visualTags: ['mandap', 'floral', 'royal-lighting', 'grand-stage'],
    aspectRatio: '16:9',
    animationTreatment: 'fade',
    platformAvailability: ['web', 'mobile'],
  },
  {
    id: 'va-wedding-candid-moments',
    url: '/images/showcase/wedding-photography.jpg',
    occasion: ['wedding', 'engagement', 'reception'],
    budgetRange: { min: 50000, max: 500000 },
    guestRange: { min: 50, max: 1500 },
    style: ['modern', 'candid', 'cinematic'],
    locationSuitability: ['hyderabad', 'secunderabad', 'warangal', 'vijayawada', 'visakhapatnam'],
    venueType: ['indoor', 'outdoor', 'garden', 'resort'],
    season: ['all', 'winter', 'monsoon', 'summer'],
    serviceCategory: ['photography'],
    sceneType: 'photography',
    visualTags: ['candid', 'cinematic-video', 'pre-wedding', 'drone'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },
  {
    id: 'va-wedding-bridal-couture',
    url: '/images/showcase/bridal-couture.jpg',
    occasion: ['wedding', 'reception', 'engagement'],
    budgetRange: { min: 40000, max: 300000 },
    guestRange: { min: 20, max: 2000 },
    style: ['royal', 'traditional', 'bespoke'],
    locationSuitability: ['hyderabad', 'telangana', 'andhra-pradesh'],
    venueType: ['indoor'],
    season: ['all'],
    serviceCategory: ['designer-studio', 'makeup-beauty'],
    sceneType: 'fashion',
    visualTags: ['maggam-work', 'bridal-lehenga', 'tanjavur-saree', 'mua'],
    aspectRatio: '4:3',
    platformAvailability: ['web', 'mobile'],
  },
  {
    id: 'va-wedding-entertainment-band',
    url: '/images/showcase/live-band.jpg',
    occasion: ['wedding', 'reception', 'corporate-event', 'anniversary'],
    budgetRange: { min: 50000, max: 500000 },
    guestRange: { min: 100, max: 3000 },
    style: ['modern', 'festive', 'high-energy'],
    locationSuitability: ['hyderabad', 'secunderabad', 'vijayawada', 'visakhapatnam'],
    venueType: ['indoor', 'outdoor', 'banquet-hall'],
    season: ['all'],
    serviceCategory: ['entertainment', 'other-services'],
    sceneType: 'entertainment',
    visualTags: ['live-music', 'dj', 'anchor', 'sound-lighting'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Birthdays
  {
    id: 'va-birthday-balloon-wonderland',
    url: '/images/showcase/birthday-balloon.jpg',
    occasion: ['birthday', 'baby-shower'],
    budgetRange: { min: 15000, max: 150000 },
    guestRange: { min: 20, max: 300 },
    style: ['playful', 'pastel', 'themed', 'modern'],
    locationSuitability: ['hyderabad', 'secunderabad', 'indoor', 'banquet-hall'],
    venueType: ['indoor', 'banquet-hall', 'home', 'lawn'],
    season: ['all'],
    serviceCategory: ['decoration', 'entertainment', 'photography'],
    sceneType: 'decoration',
    visualTags: ['balloon-arch', 'theme-backdrop', 'cutouts', 'cake-table'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },
  {
    id: 'va-birthday-kids-entertainment',
    url: '/images/showcase/birthday-entertainment.jpg',
    occasion: ['birthday'],
    budgetRange: { min: 10000, max: 80000 },
    guestRange: { min: 20, max: 200 },
    style: ['fun', 'interactive', 'high-energy'],
    locationSuitability: ['hyderabad', 'secunderabad', 'warangal'],
    venueType: ['indoor', 'outdoor'],
    season: ['all'],
    serviceCategory: ['entertainment', 'other-services'],
    sceneType: 'entertainment',
    visualTags: ['magic-show', 'games-host', 'tattoos', 'chocolate-fountain'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Engagements & Receptions
  {
    id: 'va-engagement-floral-elegance',
    url: '/images/showcase/engagement-stage.jpg',
    occasion: ['engagement', 'anniversary', 'wedding'],
    budgetRange: { min: 80000, max: 600000 },
    guestRange: { min: 50, max: 800 },
    style: ['minimal', 'elegant', 'pastel', 'floral'],
    locationSuitability: ['hyderabad', 'secunderabad', 'vijayawada'],
    venueType: ['banquet-hall', 'resort', 'garden', 'lawn'],
    season: ['all'],
    serviceCategory: ['decoration', 'photography', 'event-management'],
    sceneType: 'stage',
    visualTags: ['floral-ring', 'fairy-lights', 'minimalist-stage', 'candid-photo'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Housewarming / Religious / Festivals
  {
    id: 'va-housewarming-traditional-bliss',
    url: '/images/showcase/housewarming.jpg',
    occasion: ['housewarming', 'religious-event', 'festival'],
    budgetRange: { min: 20000, max: 200000 },
    guestRange: { min: 30, max: 500 },
    style: ['traditional', 'marigold', 'vedic', 'warm'],
    locationSuitability: ['hyderabad', 'secunderabad', 'warangal', 'vijayawada', 'visakhapatnam'],
    venueType: ['home', 'villa', 'apartment', 'courtyard'],
    season: ['all'],
    serviceCategory: ['decoration', 'photography', 'other-services'],
    sceneType: 'decoration',
    visualTags: ['marigold-toran', 'brass-lamps', 'entrance-arch', 'rangoli'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Baby Shower
  {
    id: 'va-baby-shower-pastel-nest',
    url: '/images/showcase/baby-shower.jpg',
    occasion: ['baby-shower'],
    budgetRange: { min: 25000, max: 250000 },
    guestRange: { min: 30, max: 300 },
    style: ['pastel', 'dreamy', 'traditional-modern-fusion'],
    locationSuitability: ['hyderabad', 'secunderabad'],
    venueType: ['indoor', 'banquet-hall', 'home'],
    season: ['all'],
    serviceCategory: ['decoration', 'photography', 'makeup-beauty'],
    sceneType: 'stage',
    visualTags: ['cradle-decor', 'pastel-drapes', 'maternity-photos', 'flower-jewellery'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Corporate Events
  {
    id: 'va-corporate-gala-setup',
    url: '/images/showcase/corporate-gala.jpg',
    occasion: ['corporate-event', 'school-college-event'],
    budgetRange: { min: 100000, max: 2000000 },
    guestRange: { min: 50, max: 2000 },
    style: ['modern', 'corporate', 'high-tech', 'minimal'],
    locationSuitability: ['hyderabad', 'secunderabad', 'visakhapatnam'],
    venueType: ['convention-center', 'hotel-ballroom', 'auditorium'],
    season: ['all'],
    serviceCategory: ['event-management', 'entertainment', 'other-services', 'photography'],
    sceneType: 'stage',
    visualTags: ['led-wall', 'stage-truss', 'pro-av', 'emcee', 'awards'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Anniversaries & Private Parties
  {
    id: 'va-anniversary-candlelight-soiree',
    url: '/images/showcase/anniversary-dinner.jpg',
    occasion: ['anniversary', 'private-party', 'custom-celebration'],
    budgetRange: { min: 30000, max: 350000 },
    guestRange: { min: 10, max: 150 },
    style: ['romantic', 'minimal', 'modern', 'cozy'],
    locationSuitability: ['hyderabad', 'secunderabad'],
    venueType: ['rooftop', 'resort', 'private-villa', 'outdoor'],
    season: ['winter', 'summer', 'festive'],
    serviceCategory: ['decoration', 'photography', 'entertainment'],
    sceneType: 'dining',
    visualTags: ['candlelight', 'fairy-light-canopy', 'acoustic-music', 'personalized-decor'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },

  // Custom Celebrations & Festivals
  {
    id: 'va-festival-grand-celebration',
    url: '/images/showcase/festival-celebration.jpg',
    occasion: ['festival', 'custom-celebration', 'private-party'],
    budgetRange: { min: 25000, max: 400000 },
    guestRange: { min: 30, max: 1000 },
    style: ['festive', 'traditional', 'vibrant'],
    locationSuitability: ['hyderabad', 'secunderabad', 'warangal', 'vijayawada', 'visakhapatnam'],
    venueType: ['indoor', 'outdoor', 'community-hall'],
    season: ['festive', 'winter', 'monsoon'],
    serviceCategory: ['decoration', 'entertainment', 'other-services'],
    sceneType: 'hero',
    visualTags: ['lighting', 'ethnic-decor', 'sound-systems', 'event-coordination'],
    aspectRatio: '16:9',
    platformAvailability: ['web', 'mobile'],
  },
];
