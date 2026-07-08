/**
 * Analytics-ready architecture.
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.local to enable Google Analytics.
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function trackPageView(url: string) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gtag = (window as any).gtag;
  if (gtag) {
    gtag("config", GA_MEASUREMENT_ID, { page_path: url });
  }
}

export function trackEvent(action: string, category: string, label?: string) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gtag = (window as any).gtag;
  if (gtag) {
    gtag("event", action, { event_category: category, event_label: label });
  }
}