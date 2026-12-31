"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics/gtag";
import { WHATSAPP_LINK } from "@/lib/constants/contact";
import type { Locale } from "@/content/types";

type EstimatorFloatingTriggerProps = {
  locale: Locale;
};

export function EstimatorFloatingTrigger({ locale }: EstimatorFloatingTriggerProps) {
  const pathname = usePathname() || "/";
  const isEs = pathname === "/es" || pathname.startsWith("/es/");
  const isFr = pathname === "/fr" || pathname.startsWith("/fr/");
  const isEstimatorPage = pathname === "/estimator" || pathname === "/zh/estimator";

  const estimateLabel = isEs
    ? "Estimar"
    : isFr
      ? "Estimer"
      : locale === "zh"
        ? "预算测算"
        : "Estimate";

  const estimateDesktopLabel = isEs
    ? "Estimar Presupuesto"
    : isFr
      ? "Estimer mon budget"
      : locale === "zh"
        ? "60秒预算测算"
        : "Estimate Budget";

  const waMessage = isEs
    ? "Hola Decoropic, estoy revisando su web y quisiera cotizar materiales de construcción o mobiliario FF&E desde Foshan."
    : isFr
      ? "Bonjour Decoropic, je consulte votre site et souhaite un devis matériaux ou mobilier depuis Foshan."
      : "Hi Decoropic, I am browsing your website and would like a project quote for building materials / FF&E from Foshan.";

  return (
    <div
      aria-label="Quick project actions"
      className="fixed bottom-4 right-3 z-40 flex items-center gap-2 sm:bottom-5 sm:right-5"
    >
      {!isEstimatorPage && (
        <Link
          href={locale === "zh" ? "/zh/estimator" : "/estimator"}
          onClick={() =>
            trackEvent("estimator_open", {
              page: pathname,
              source_site: "decoropic",
              source: "floating_trigger"
            })
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-pine px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_30px_rgba(28,56,51,0.28)] transition-colors hover:bg-brand-pine-dark sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
        >
          <Calculator size={15} aria-hidden />
          <span className="sm:hidden">{estimateLabel}</span>
          <span className="hidden sm:inline">{estimateDesktopLabel}</span>
        </Link>
      )}
      <a
        href={WHATSAPP_LINK(waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        data-source-page={`floating:${pathname}`}
        className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold px-3.5 py-2.5 text-xs font-bold text-brand-pine-dark shadow-[0_14px_30px_rgba(28,56,51,0.26)] transition-colors hover:bg-brand-gold/90 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
      >
        <MessageCircle size={15} aria-hidden />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
