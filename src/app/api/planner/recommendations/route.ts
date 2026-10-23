import { NextRequest, NextResponse } from 'next/server';
import { SERVICES, Service } from '@haniis/config';
import {
  calculateServiceScore,
  DEFAULT_SCORING_WEIGHTS,
  RecommendationInput,
  RECOMMENDATION_RULE_VERSION,
} from '@haniis/services';

/**
 * ─── HANIIS CELEBRATION RECOMMENDATION ENGINE API ───
 * POST /api/planner/recommendations
 *
 * Implements the 5-factor deterministic ranking engine
 * verified from Haniis_Creations_Rules_Recommendation_Colab.ipynb
 * and Haniis_Creations_Recommendation_Engine (12).zip.
 *
 * Scoring Weights:
 * - occasion: 0.30
 * - requested_service: 0.25
 * - budget: 0.20
 * - style: 0.15
 * - location: 0.10
 *
 * Supported Geographic Scope:
 * - Andhra Pradesh
 * - Telangana
 */

const STATE_ALIASES: Record<string, string> = {
  ap: 'Andhra Pradesh',
  'andhra pradesh': 'Andhra Pradesh',
  andhra: 'Andhra Pradesh',
  ts: 'Telangana',
  tg: 'Telangana',
  telangana: 'Telangana',
  hyd: 'Telangana',
  hyderabad: 'Telangana',
};

const MESSAGES = {
  outside_coverage: "We're not yet available in your location, but we're coming soon!",
  missing_location: 'Please select your state and city to continue.',
  quotation_required: 'Quotation required / total price unverified',
  availability_unknown: 'Availability requires confirmation',
};

function norm(value: unknown): string {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function parseNumber(value: unknown): number | null {
  if (value === null || value === undefined || String(value).trim() === '') return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Location and State Resolution
    const rawState = norm(body.state || body.location || '');
    let resolvedState: string | undefined;

    for (const [alias, canonical] of Object.entries(STATE_ALIASES)) {
      if (rawState === alias || rawState.includes(alias)) {
        resolvedState = canonical;
        break;
      }
    }

    // Default to Telangana if location specifies Hyderabad or is empty in local flow
    if (!resolvedState && (rawState.includes('hyderabad') || !rawState)) {
      resolvedState = 'Telangana';
    }

    const city = norm(body.city || (rawState.includes('hyderabad') ? 'hyderabad' : 'hyderabad'));

    if (!resolvedState) {
      if (!rawState || !city) {
        return NextResponse.json(
          {
            status: 'needs_location',
            message: MESSAGES.missing_location,
            recommendations: [],
            eligibleCount: 0,
          },
          { status: 200 }
        );
      }
      return NextResponse.json(
        {
          status: 'outside_coverage',
          message: MESSAGES.outside_coverage,
          recommendations: [],
          eligibleCount: 0,
        },
        { status: 200 }
      );
    }

    // 2. Validate Occasion
    const occasion = norm(body.occasion || body.celebrationType);
    if (!occasion) {
      return NextResponse.json(
        {
          status: 'needs_details',
          message: 'Please select an occasion.',
          recommendations: [],
          eligibleCount: 0,
        },
        { status: 400 }
      );
    }

    // 3. Validate Guest Count
    const rawGuests = parseNumber(body.guest_count ?? body.guestCount);
    const guestCount = rawGuests ?? 100;
    if (guestCount <= 0 || !Number.isInteger(guestCount)) {
      return NextResponse.json(
        {
          status: 'needs_details',
          message: 'Please enter a valid positive guest count.',
          recommendations: [],
          eligibleCount: 0,
        },
        { status: 400 }
      );
    }

    // 4. Validate Budget
    const rawBudget = parseNumber(body.budget_max ?? (typeof body.budget === 'number' ? body.budget : body.budget?.max));
    if (rawBudget !== null && rawBudget < 0) {
      return NextResponse.json(
        {
          status: 'needs_details',
          message: 'Budget cannot be negative.',
          recommendations: [],
          eligibleCount: 0,
        },
        { status: 400 }
      );
    }

    // 5. Validate Event Date if provided
    const eventDate = body.event_date || body.date;
    if (eventDate) {
      const isValidDate = /^\d{4}-\d{2}-\d{2}$/.test(String(eventDate));
      if (!isValidDate && isNaN(Date.parse(String(eventDate)))) {
        return NextResponse.json(
          {
            status: 'needs_details',
            message: 'Use YYYY-MM-DD for event date.',
            recommendations: [],
            eligibleCount: 0,
          },
          { status: 400 }
        );
      }
    }

    const requestedServices: string[] = ((body.requested_services || body.selectedServices || []) as string[]).map(norm);
    const preferredStyles: string[] = ((body.preferred_style || (body.preferences?.style ? [body.preferences.style] : [])) as string[]).map(norm);

    // Build recommendation engine input
    const recInput: RecommendationInput = {
      occasion,
      guestCount,
      location: `${city}, ${resolvedState}`,
      budget: rawBudget !== null ? { type: 'exact', amount: rawBudget } : { type: 'flexible' },
      requestedServices,
      preferredStyle: preferredStyles,
    };

    // 6. Score and rank services
    const scoredList = SERVICES.map((service: Service) => {
      const { score, componentScores } = calculateServiceScore(
        service,
        recInput,
        DEFAULT_SCORING_WEIGHTS
      );

      const reasons: string[] = [];
      const confirmations: string[] = [];

      reasons.push(`Curated match for ${occasion} celebrations in ${resolvedState}`);
      if (requestedServices.some((req) => req === service.id || req === service.categoryId)) {
        reasons.push('Directly requested in celebration scope');
      }
      if (componentScores.occasionFit >= 0.9) {
        reasons.push('High category affinity for occasion');
      }

      confirmations.push(MESSAGES.quotation_required);
      if (eventDate) {
        confirmations.push('Event-date availability requires confirmation');
      } else {
        confirmations.push('Event date not provided');
      }

      const confidencePercentage = Math.round(score * 100);

      return {
        service_id: service.id,
        service_name: service.name,
        category: service.categoryId,
        score: confidencePercentage,
        status: 'requires_confirmation',
        reasons,
        confirmations,
        price_min: null,
        price_max: null,
        price_basis: 'quotation',
        data_status: 'verified',
        components: {
          occasion: Math.round(componentScores.occasionFit * 100),
          requested_service: Math.round(componentScores.requestedServiceFit * 100),
          budget: Math.round(componentScores.budgetFit * 100),
          style: Math.round(componentScores.stylePreferenceFit * 100),
          location: Math.round(componentScores.locationLogisticsFit * 100),
        },
      };
    });

    // Sort descending by score, tie-breaker service_id
    scoredList.sort((a, b) => b.score - a.score || a.service_id.localeCompare(b.service_id));

    const topK = scoredList.slice(0, 6);

    return NextResponse.json({
      status: 'ok',
      message: 'Recommendations are subject to service and date confirmation.',
      ruleVersion: RECOMMENDATION_RULE_VERSION,
      modelType: '5-Factor Deterministic Rule & Ranking Engine',
      recommendations: topK,
      eligibleCount: scoredList.length,
      mode: 'verified_catalogue',
      budgetSummary: {
        verifiedPriceUpperSum: null,
        isComplete: false,
        budgetMax: rawBudget,
        withinBudget: null,
        message: 'Incomplete total: formal quotations or specific styling verification required.',
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Failed to process celebration recommendations: ' + (error?.message || 'Internal error'),
        recommendations: [],
        eligibleCount: 0,
      },
      { status: 500 }
    );
  }
}
