"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics/gtag";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

type FfeTrackerCtaProps = {
  sourcePage: string;
  variant?: "hotel" | "villa";
};

export function FfeTrackerCta({ sourcePage, variant = "hotel" }: FfeTrackerCtaProps) {
  const isHotel = variant === "hotel";
  const heading = isHotel
    ? "Free 2026–2027 Hotel FF&E Specification Tracker (Excel / CSV)"
    : "Free 2026–2027 Villa & Apartment BOQ & Spec Tracker (Excel / CSV)";
  const description = isHotel
    ? "Download our ready-to-use 14-column room-by-room FF&E BOQ template (item codes, +5% attic stock, voltage/plumbing checks, mock-up sign-off, Foshan QC & 40HQ floor tags) — or send us your room schedule for a 24-hour Foshan FOB pricing table."
    : "Download our 7-category villa & apartment material specification tracker (single-batch porcelain tiles, sanitaryware, kitchens, wardrobes, doors, lighting & container tags) — or send your floor plans for a 24-hour Foshan FOB package quote.";
  const waText = isHotel
    ? "Hi Decoropic, I downloaded your 2026 Hotel FF&E Specification Tracker and would like a priced Foshan FOB BOQ and 40HQ container plan for my hotel project."
    : "Hi Decoropic, I downloaded your 2026 Villa & Apartment Material Spec Tracker and would like a priced Foshan FOB package quote for my project.";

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
            Free Procurement Template · Ready for Excel &amp; Google Sheets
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
            Download Free CSV Tracker ↓
          </a>
          <a
            href={WHATSAPP_LINK(waText)}
            target="_blank"
            rel="noopener noreferrer"
            data-source-page={sourcePage}
            className="border border-brand-ivory/35 px-6 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-brand-ivory transition-colors hover:border-brand-gold hover:text-brand-gold"
          >
            Get 24h Priced BOQ (WhatsApp) →
          </a>
          <div className="flex flex-wrap justify-center gap-4 pt-1 text-xs">
            <Link href="/tools/hotel-ffe-budget-calculator" className="text-brand-gold underline underline-offset-2 hover:text-brand-ivory">
              Hotel FF&amp;E Calculator
            </Link>
            <Link href="/contact?type=commercial" className="text-brand-ivory/80 underline underline-offset-2 hover:text-brand-gold">
              Upload Drawings / BOQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
