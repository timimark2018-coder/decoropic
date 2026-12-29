"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/gtag";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

type FfeTrackerCtaProps = {
  sourcePage: string;
  variant?: "hotel" | "villa";
  lang?: "en" | "es";
};

export function FfeTrackerCta({ sourcePage, variant = "hotel", lang = "en" }: FfeTrackerCtaProps) {
  const isHotel = variant === "hotel";
  const isEs = lang === "es";

  const eyebrow = isEs
    ? "Plantilla Gratuita de Compras · Lista para Excel y Google Sheets"
    : "Free Procurement Template · Ready for Excel & Google Sheets";
  const heading = isEs
    ? isHotel
      ? "Plantilla Gratuita 2026–2027: Matriz BOQ de FF&E Hotelero y Acabados (Excel / CSV)"
      : "Plantilla Gratuita 2026–2027: Lista BOQ para Villas y Condominios desde China (Excel / CSV)"
    : isHotel
      ? "Free 2026–2027 Hotel FF&E Specification Tracker (Excel / CSV)"
      : "Free 2026–2027 Villa & Apartment BOQ & Spec Tracker (Excel / CSV)";
  const description = isEs
    ? "Descargue nuestra matriz de 14 columnas (códigos por habitación, +5% stock de reposición, voltaje 110V/220V, control QC en Foshan y etiquetado para contenedor 40HQ) — o envíenos sus planos por WhatsApp para recibir una cotización FOB Foshan en 24 horas."
    : isHotel
      ? "Download our ready-to-use 14-column room-by-room FF&E BOQ template (item codes, +5% attic stock, voltage/plumbing checks, mock-up sign-off, Foshan QC & 40HQ floor tags) — or send us your room schedule for a 24-hour Foshan FOB pricing table."
      : "Download our 7-category villa & apartment material specification tracker (single-batch porcelain tiles, sanitaryware, kitchens, wardrobes, doors, lighting & container tags) — or send your floor plans for a 24-hour Foshan FOB package quote.";
  const waText = isEs
    ? "Hola Decoropic, descargué su plantilla 2026 de BOQ / FF&E y quisiera recibir una cotización FOB Foshan y plan de contenedor 40HQ para mi proyecto en Latinoamérica."
    : isHotel
      ? "Hi Decoropic, I downloaded your 2026 Hotel FF&E Specification Tracker and would like a priced Foshan FOB BOQ and 40HQ container plan for my hotel project."
      : "Hi Decoropic, I downloaded your 2026 Villa & Apartment Material Spec Tracker and would like a priced Foshan FOB package quote for my project.";
  const downloadLabel = isEs ? "Descargar Plantilla CSV Gratis ↓" : "Download Free CSV Tracker ↓";
  const waLabel = isEs ? "Cotizar BOQ en 24h (WhatsApp) →" : "Get 24h Priced BOQ (WhatsApp) →";
  const calcLabel = isEs ? "Calculadora FF&E Hotelero" : "Hotel FF&E Calculator";
  const contactLabel = isEs ? "Enviar Planos / BOQ" : "Upload Drawings / BOQ";

  function handleDownload() {
    trackEvent("lead_magnet_download", {
      event_category: "conversion",
      asset: "decoropic_hotel_ffe_spec_tracker_2026_csv",
      source_page: sourcePage
    });
  }

  return (
    <section className="my-12 rounded-xl border border-brand-gold/40 bg-brand-pine-dark p-6 text-brand-ivory shadow-md sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
            {eyebrow}
          </p>
          <h2
            className="mt-2 text-brand-ivory"
            style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.35rem, 2.4vw, 1.85rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-ivory/80">{description}</p>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            href="/downloads/decoropic-hotel-ffe-spec-tracker-2026.csv"
            download="decoropic-hotel-ffe-spec-tracker-2026.csv"
            onClick={handleDownload}
            className="bg-brand-gold px-6 py-3.5 text-center text-xs font-bold uppercase tracking-[0.16em] text-brand-pine-dark transition-colors hover:bg-brand-gold/90"
          >
            {downloadLabel}
          </a>
          <a
            href={WHATSAPP_LINK(waText)}
            target="_blank"
            rel="noopener noreferrer"
            data-source-page={sourcePage}
            className="border border-brand-ivory/35 px-6 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-brand-ivory transition-colors hover:border-brand-gold hover:text-brand-gold"
          >
            {waLabel}
          </a>
          <div className="flex flex-wrap justify-center gap-4 pt-1 text-xs">
            <Link href="/tools/hotel-ffe-budget-calculator" className="text-brand-gold underline underline-offset-2 hover:text-brand-ivory">
              {calcLabel}
            </Link>
            <Link href="/contact?type=commercial" className="text-brand-ivory/80 underline underline-offset-2 hover:text-brand-gold">
              {contactLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
