import { CelebrationPackage } from '@haniis/core';

export type { CelebrationPackage };

export const PACKAGES: CelebrationPackage[] = [
  {
    id: 'essential',
    name: 'Essential Package',
    positioning: 'For Small Functions',
    startingPrice: 75000,
    priceFormatted: '₹75,000',
    description:
      'Curated core services for intimate family gatherings, pujas, and private celebrations that require professional management without complexity.',
    inclusions: [
      'Basic event planning',
      'Venue assistance',
      'Simple décor',
      'Standard catering',
      'Basic photography',
    ],
    defaultOccasion: 'private-party',
    serviceIds: [
      'event-coordination',
      'venue-coordination',
      'stage-decoration',
      'catering',
      'candid-photography',
    ],
    ctaText: 'Choose Essential',
    isFeatured: false,
    accentClass: 'border-[#E5DDCF]',
  },
  {
    id: 'celebration',
    name: 'Celebration Package',
    positioning: 'For Birthdays, Engagements and Family Events',
    startingPrice: 150000,
    priceFormatted: '₹1,50,000',
    description:
      'Our signature festive experience for milestones, themed birthdays, and engagements with bespoke theme décor, catering, and lively entertainment.',
    inclusions: [
      'Event planning and coordination',
      'Theme décor',
      'Customised catering',
      'Photography and videography',
      'Entertainment and games',
    ],
    defaultOccasion: 'birthday',
    serviceIds: [
      'complete-event-planning',
      'theme-decoration',
      'catering',
      'traditional-photography',
      'videography',
      'games',
      'djs',
    ],
    ctaText: 'Choose Celebration',
    isFeatured: true,
    accentClass: 'border-[#C8A25D]',
  },
  {
    id: 'premium',
    name: 'Premium Complete Package',
    positioning: 'For Weddings and Large Events',
    startingPrice: 350000,
    priceFormatted: '₹3,50,000',
    description:
      'Comprehensive royal production for grand weddings and marquee celebrations with designer couture styling, celebrity talent, and full on-site management.',
    inclusions: [
      'Complete event management',
      'Premium venue and décor',
      'Custom-designed outfits',
      'Bridal makeup and styling',
      'Premium catering',
      'Photography and videography',
      'Celebrity artists and entertainment',
      'On-site coordination',
    ],
    defaultOccasion: 'wedding',
    serviceIds: [
      'wedding-planning',
      'wedding-decoration',
      'stage-decoration',
      'customized-outfits',
      'bridal-makeup',
      'hair-styling',
      'catering',
      'candid-photography',
      'videography',
      'celebrity-appearances',
      'event-execution',
    ],
    ctaText: 'Choose Premium',
    isFeatured: false,
    accentClass: 'border-[#0B3028]',
  },
];

export function getPackageById(id: string | null | undefined): CelebrationPackage | undefined {
  if (!id) return undefined;
  const normId = id.toLowerCase().replace(/-package$/, '').trim();
  return PACKAGES.find((p) => p.id === normId || p.name.toLowerCase().includes(normId));
}

export function recommendPackageForRequest(params: {
  occasion?: string;
  budgetAmount?: number | null;
  guestCount?: number;
}): { package: CelebrationPackage; rationale: string } {
  const occasion = (params.occasion || '').toLowerCase();
  const budget = params.budgetAmount ?? null;
  const guests = params.guestCount ?? 100;

  // Grounded rule: Wedding or large event (> 250 guests) or budget >= 350000 -> Premium Complete
  if (occasion.includes('wedding') || (budget !== null && budget >= 350000) || guests >= 250) {
    return {
      package: PACKAGES[2], // Premium Complete
      rationale:
        budget && budget >= 350000
          ? `Alongsides your ₹${budget.toLocaleString('en-IN')} budget ceiling with full management, custom couture, bridal styling, and celebrity talent.`
          : occasion.includes('wedding')
          ? 'Weddings and grand ceremonies benefit most from complete management, premium venue décor, bridal styling, and multi-service coordination.'
          : `Tailored for large gatherings (${guests} guests) requiring on-site coordination and complete management.`,
    };
  }

  // Grounded rule: Intimate event (< 80 guests) and budget < 150000 or small occasion
  if (
    (budget !== null && budget < 150000) ||
    (guests <= 80 &&
      (occasion.includes('private') ||
        occasion.includes('puja') ||
        occasion.includes('religious') ||
        occasion.includes('housewarming')))
  ) {
    return {
      package: PACKAGES[0], // Essential
      rationale:
        budget && budget < 150000
          ? `Optimal fit for budget under ₹1,50,000, covering planning, venue assistance, essential décor, catering, and photography.`
          : `Ideal for intimate gatherings (${guests} guests) focusing on essential celebration requirements without unnecessary complexity.`,
    };
  }

  // Default: Celebration Package: Birthdays, engagements, family events, budget 1.5L - 3.5L
  return {
    package: PACKAGES[1], // Celebration
    rationale: budget
      ? `Balances thematic décor, customized catering, photography, and interactive games within your ₹${budget.toLocaleString('en-IN')} budget.`
      : `Most recommended for ${occasion || 'family milestone'} celebrations with curated theme décor, entertainment, and photo/video coverage.`,
  };
}
