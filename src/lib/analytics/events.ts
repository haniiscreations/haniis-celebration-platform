/**
 * Haniis Privacy-Preserving Event Tracking
 * Tracks high-level customer journey funnels without collecting PII or credentials.
 */

type AnalyticsEvent =
  | { name: 'page_view'; properties?: { path: string } }
  | { name: 'designer_started'; properties?: { initialType?: string } }
  | { name: 'designer_step_completed'; properties: { step: number; occasion?: string } }
  | { name: 'designer_completed'; properties: { occasion: string; servicesCount: number; budgetType: string } }
  | { name: 'enquiry_submitted'; properties: { occasion: string; hasBudget: boolean; servicesCount: number } }
  | { name: 'whatsapp_click'; properties: { placement: string; occasion?: string } }
  | { name: 'phone_click'; properties: { placement: string } }
  | { name: 'quote_viewed'; properties: { quoteId: string } };

export function trackEvent(event: AnalyticsEvent) {
  if (typeof window === 'undefined') return;

  try {
    // Vercel Analytics custom event dispatch if available
    if ((window as any).va) {
      (window as any).va('event', {
        name: event.name,
        data: event.properties,
      });
    }

    // Google Tag Manager / GA4 datalayer if present
    if (Array.isArray((window as any).dataLayer)) {
      (window as any).dataLayer.push({
        event: event.name,
        ...event.properties,
      });
    }
  } catch {
    // Non-blocking
  }
}
