// ─── UTM parameter capture & sessionStorage persistence ──────────────────────
// Call captureUtm() on page load; use getStoredUtm(), getStoredReferrer(),
// getStoredLandingPage(), and getAttributionLabel() in analytics events,
// lead forms, and WhatsApp links so every inquiry can be reconciled by channel.

const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term"
] as const;

const SESSION_KEY = "decoropic_utm";
const REFERRER_KEY = "decoropic_referrer";
const LANDING_KEY = "decoropic_landing_page";

export type UtmParam = (typeof UTM_PARAMS)[number];
export type UtmData = Partial<Record<UtmParam, string>>;

/**
 * Read UTM params from the current URL and persist to sessionStorage.
 * Also captures the first landing page path and document.referrer once per session.
 */
export function captureUtm(): void {
  if (typeof window === "undefined") return;

  try {
    const params = new URLSearchParams(window.location.search);
    const utm: UtmData = {};
    let hasUtm = false;

    for (const key of UTM_PARAMS) {
      const val = params.get(key);
      if (val) {
        utm[key] = val;
        hasUtm = true;
      }
    }

    // Only overwrite if this page load actually carries UTM params (preserve
    // the original entry-point UTM as the visitor navigates across pages).
    if (hasUtm) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(utm));
    }

    // Capture first landing page path once per session
    if (!sessionStorage.getItem(LANDING_KEY) && window.location.pathname) {
      sessionStorage.setItem(LANDING_KEY, window.location.pathname);
    }

    // Always capture external referrer on first landing (not overwritten on internal navigation)
    if (!sessionStorage.getItem(REFERRER_KEY) && document.referrer) {
      try {
        const refHost = new URL(document.referrer).hostname.toLowerCase();
        const curHost = window.location.hostname.toLowerCase();
        if (refHost && refHost !== curHost) {
          sessionStorage.setItem(REFERRER_KEY, document.referrer);
        }
      } catch {
        sessionStorage.setItem(REFERRER_KEY, document.referrer);
      }
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

/**
 * Retrieve stored UTM params from sessionStorage.
 */
export function getStoredUtm(): UtmData {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as UtmData) : {};
  } catch {
    return {};
  }
}

/**
 * Retrieve the original external referrer captured on first landing.
 */
export function getStoredReferrer(): string {
  if (typeof window === "undefined") return "";
  try {
    return sessionStorage.getItem(REFERRER_KEY) ?? "";
  } catch {
    return "";
  }
}

/**
 * Retrieve the first landing page path captured in this session.
 */
export function getStoredLandingPage(): string {
  if (typeof window === "undefined") return "";
  try {
    return sessionStorage.getItem(LANDING_KEY) ?? "";
  } catch {
    return "";
  }
}

/**
 * Classify the visitor's session into a concise human-readable source & channel
 * for GA4 events, email notifications, and WhatsApp reconciliation.
 */
export function getAttributionSummary(): {
  channel: "ai_assistant" | "organic_search" | "campaign" | "referral" | "direct";
  label: string;
} {
  const utm = getStoredUtm();
  const ref = getStoredReferrer();
  const rawSource = (utm.utm_source || "").toLowerCase();
  let refHost = "";
  if (ref) {
    try {
      refHost = new URL(ref).hostname.toLowerCase();
    } catch {
      refHost = ref.toLowerCase();
    }
  }
  const haystack = `${rawSource} ${refHost}`;

  if (/chatgpt|openai/.test(haystack)) return { channel: "ai_assistant", label: "ChatGPT" };
  if (/perplexity/.test(haystack)) return { channel: "ai_assistant", label: "Perplexity" };
  if (/gemini|bard/.test(haystack)) return { channel: "ai_assistant", label: "Gemini" };
  if (/claude\.ai|anthropic/.test(haystack)) return { channel: "ai_assistant", label: "Claude" };
  if (/copilot\.microsoft/.test(haystack)) return { channel: "ai_assistant", label: "Copilot" };

  if (utm.utm_source) {
    const clean = utm.utm_medium ? `${utm.utm_source}/${utm.utm_medium}` : utm.utm_source;
    return { channel: "campaign", label: clean };
  }

  if (/(^|\.)google\./.test(refHost)) return { channel: "organic_search", label: "Google" };
  if (/(^|\.)bing\.com$/.test(refHost)) return { channel: "organic_search", label: "Bing" };
  if (/(^|\.)duckduckgo\.com$/.test(refHost)) return { channel: "organic_search", label: "DuckDuckGo" };
  if (/(^|\.)yahoo\./.test(refHost)) return { channel: "organic_search", label: "Yahoo" };
  if (refHost) return { channel: "referral", label: refHost.replace(/^www\./, "") };

  return { channel: "direct", label: "Direct" };
}

/**
 * Append a short reconciliation tag (e.g. "[Ref: ChatGPT | /solutions/hotels]")
 * to a wa.me / api.whatsapp.com URL's `text` parameter so real WhatsApp chats
 * can be matched against GA4 and GSC traffic sources.
 */
export function appendAttributionToWhatsAppHref(rawHref: string, sourcePage?: string): string {
  try {
    const url = new URL(rawHref);
    const existingText = url.searchParams.get("text") ?? "";
    if (existingText.includes("[Ref:")) return rawHref;

    const { label } = getAttributionSummary();
    const page = sourcePage || (typeof window !== "undefined" ? window.location.pathname : "");
    const landing = getStoredLandingPage();
    const pageTag = landing && landing !== page ? `${landing} -> ${page}` : page || "/";
    const refSuffix = `[Ref: ${label} | ${pageTag}]`;

    const nextText = existingText
      ? `${existingText} ${refSuffix}`
      : `Hi Decoropic, I would like a project quote for building materials / FF&E from China. ${refSuffix}`;
    url.searchParams.set("text", nextText);
    return url.toString();
  } catch {
    return rawHref;
  }
}
