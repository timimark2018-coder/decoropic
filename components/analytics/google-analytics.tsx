"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { CONSENT_KEY } from "@/components/analytics/cookie-consent-banner";
import { trackEvent, trackPageView } from "@/lib/analytics/gtag";
import {
  appendAttributionToWhatsAppHref,
  captureUtm,
  getAttributionSummary,
  getStoredLandingPage
} from "@/lib/utm-tracking";

// Support both the original env var name and the shorter alias
const gaId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
  process.env.NEXT_PUBLIC_GA_ID ||
  "";
const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
const primaryId = gaId || adsId;

// EEA + UK + CH ISO-3166 region codes requiring strict opt-in before storage
const EEA_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
  "DE", "GR", "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU",
  "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "GB", "CH"
];

export function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    captureUtm();
    if (!primaryId || !pathname) return;
    const query = searchParams?.toString();
    const url = `${window.location.origin}${pathname}${query ? `?${query}` : ""}`;
    trackPageView(url);
  }, [pathname, searchParams]);

  // whatsapp_click 走事件委托:全站 WhatsApp 链接(wa.me 与 api.whatsapp.com，
  // 含 content 里写死的那些)一处覆盖，同时在跳转前自动给消息附带来源短码
  // ([Ref: ChatGPT | /solutions/hotels])，方便业务端直接对账真实询盘来源。
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(
        'a[href*="wa.me/"], a[href*="api.whatsapp.com/"]'
      );
      if (!link) return;
      captureUtm();
      const sourcePage = link.dataset.sourcePage ?? window.location.pathname;
      const attribution = getAttributionSummary();
      const landingPage = getStoredLandingPage() || window.location.pathname;

      const enrichedHref = appendAttributionToWhatsAppHref(link.href, sourcePage);
      if (enrichedHref !== link.href) {
        link.href = enrichedHref;
      }

      trackEvent("whatsapp_click", {
        event_category: "engagement",
        source_page: sourcePage,
        landing_page: landingPage,
        traffic_channel: attribution.channel,
        attribution_source: attribution.label
      });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!primaryId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${primaryId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;

          /* Consent Mode v2 (Regional): strict opt-in denied in EEA/UK/CH;
             elsewhere only analytics defaults to granted. Ads require explicit consent. */
          gtag('consent','default',{
            region: ${JSON.stringify(EEA_REGIONS)},
            analytics_storage:'denied',
            ad_storage:'denied',
            ad_user_data:'denied',
            ad_personalization:'denied',
            wait_for_update:2000
          });
          gtag('consent','default',{
            analytics_storage:'granted',
            ad_storage:'denied',
            ad_user_data:'denied',
            ad_personalization:'denied'
          });

          try {
            var storedConsent = localStorage.getItem('${CONSENT_KEY}');
            if (storedConsent === 'granted') {
              gtag('consent','update',{
                analytics_storage:'granted',
                ad_storage:'granted',
                ad_user_data:'granted',
                ad_personalization:'granted'
              });
            } else if (storedConsent === 'denied') {
              gtag('consent','update',{
                analytics_storage:'denied',
                ad_storage:'denied',
                ad_user_data:'denied',
                ad_personalization:'denied'
              });
            }
          } catch (e) {}

          gtag('js', new Date());
          ${gaId ? `gtag('config','${gaId}',{send_page_view:false});` : ""}
          ${adsId ? `gtag('config','${adsId}',{allow_enhanced_conversions:true});` : ""}
        `}
      </Script>
    </>
  );
}
