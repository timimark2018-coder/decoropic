// ─── GA4 / Google Ads event SDK ──────────────────────────────────────────────
// Thin wrapper around the global gtag() function.
// All functions are safe to call from SSR — they no-op when window is absent.

import { getStoredUtm } from "@/lib/utm-tracking";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function gtagAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.gtag === "function";
}

export function trackPageView(url: string): void {
  if (!gtagAvailable()) return;
  window.gtag!("event", "page_view", {
    page_location: url,
    page_path: new URL(url, window.location.origin).pathname
  });
}

/**
 * Supply normalized first-party contact data for Google Ads Enhanced Conversions
 * right before firing a conversion ping. Google hashes these fields client-side (SHA-256).
 */
export function setEnhancedConversionUserData(input: {
  email?: string;
  phone?: string;
}): void {
  if (!gtagAvailable()) return;
  if (!process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || !process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL) return;
  try {
    if (window.localStorage.getItem("decoropic_analytics_consent") !== "granted") return;
  } catch {
    return;
  }
  const userData: Record<string, string> = {};

  if (input.email) {
    const cleanEmail = input.email.trim().toLowerCase();
    if (cleanEmail.includes("@")) {
      userData.email = cleanEmail;
    }
  }

  if (input.phone) {
    const digits = input.phone.replace(/[^\d+]/g, "");
    if (/^\+?[1-9]\d{6,14}$/.test(digits)) {
      userData.phone_number = digits.startsWith("+") ? digits : `+${digits}`;
    }
  }

  if (Object.keys(userData).length > 0) {
    window.gtag!("set", "user_data", userData);
  }
}

/**
 * Fire a GA4 custom event. UTM params stored in sessionStorage are
 * automatically merged so every event carries campaign context.
 */
export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {}
): void {
  if (!gtagAvailable()) return;
  const utm = getStoredUtm();
  window.gtag!("event", eventName, { ...utm, ...params });
}

/**
 * Fire a lead-category event AND, if Google Ads conversion IDs are
 * configured, also send a Google Ads conversion ping (with Enhanced Conversions
 * if setEnhancedConversionUserData was called first).
 */
export function trackLead(
  eventName: string,
  params: Record<string, unknown> = {}
): void {
  trackEvent(eventName, { event_category: "lead", ...params });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;

  if (!adsId || !conversionLabel || !gtagAvailable()) return;

  window.gtag!("event", "conversion", {
    send_to: `${adsId}/${conversionLabel}`,
    value: typeof params.value === "number" ? params.value : 1,
    currency: typeof params.currency === "string" ? params.currency : "USD",
    ...params
  });
  if (eventName === "estimator_lead_submitted") window.gtag!("set", "user_data", null);
}
