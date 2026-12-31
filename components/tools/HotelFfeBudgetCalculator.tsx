"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics/gtag";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

type HotelTier = {
  id: "functional" | "midrange" | "premium";
  label: string;
  stars: string;
  perKeyLow: number;
  perKeyHigh: number;
  cbmPerKey: number;
  specSummary: string;
};

const TIERS: HotelTier[] = [
  {
    id: "functional",
    label: "3-Star Functional",
    stars: "3-Star / Business",
    perKeyLow: 4500,
    perKeyHigh: 7500,
    cbmPerKey: 4.8,
    specSummary: "Commercial melamine/HPL casegoods, contract fabric seating, 600×600 porcelain tiles, LED lighting & durable sanitaryware."
  },
  {
    id: "midrange",
    label: "4-Star Mid-Range",
    stars: "4-Star / Boutique",
    perKeyLow: 7500,
    perKeyHigh: 12000,
    cbmPerKey: 5.8,
    specSummary: "Engineered veneer casegoods, upholstered headboards, 600×1200 porcelain tiles, wall-hung WCs, quartz vanities & layered lighting."
  },
  {
    id: "premium",
    label: "5-Star Bespoke",
    stars: "5-Star / Resort",
    perKeyLow: 12000,
    perKeyHigh: 22000,
    cbmPerKey: 7.2,
    specSummary: "Bespoke millwork, sintered stone / 1.5×3m porcelain slabs, solid-wood acoustic doors, signature pendants & branded-grade brassware."
  }
];

type MarketProfile = {
  id: string;
  label: string;
  transit: string;
  dutyNote: string;
  compliance: string;
  turnkeyNote: string;
  marketHref: string;
};

const MARKETS: MarketProfile[] = [
  {
    id: "australia",
    label: "Australia (Sydney / Melbourne / Brisbane / Perth)",
    transit: "14–22 days sea freight",
    dutyNote: "0% preferential customs duty on qualifying Chinese FF&E & tiles under ChAFTA (with Certificate of Origin).",
    compliance: "Lock WaterMark / WELS (plumbing), RCM (electrical) and ISPM-15 export crating before factory production.",
    turnkeyNote: "China-side remote design, Foshan sourcing, QC & phased 40HQ export; local customs & installation by your Australian contractor.",
    marketHref: "/markets/australia"
  },
  {
    id: "gcc",
    label: "Middle East / GCC (UAE, Saudi Arabia, Qatar)",
    transit: "14–25 days sea freight",
    dutyNote: "~5% standard GCC customs duty on imported hotel FF&E, tiles and architectural lighting.",
    compliance: "Verify Saudi SABER/SASO or UAE ESMA conformity, 230V/50Hz Type G ratings and UV-stable outdoor finishes upfront.",
    turnkeyNote: "China-side remote design, Foshan sourcing, QC & phased 40HQ export; local clearing & site fitting by your GCC contractor.",
    marketHref: "/markets/middle-east"
  },
  {
    id: "sea",
    label: "Southeast Asia (Singapore, Thailand, Vietnam)",
    transit: "4–14 days sea freight",
    dutyNote: "Preferential ACFTA Form E tariff rates on qualifying Chinese hospitality furniture and finishes.",
    compliance: "Confirm Singapore PUB WELS & CPSO Safety Mark, Thailand TISI or Vietnam QCVN plus moisture-resistant tropical joinery.",
    turnkeyNote: "China-side remote design, Foshan sourcing, QC & phased 40HQ export; local clearance & installation by your local team.",
    marketHref: "/markets/southeast-asia"
  },
  {
    id: "ghana",
    label: "Ghana (Accra / Kumasi / Tamale — Tema Port)",
    transit: "28–35 days to Tema Port",
    dutyNote: "ECOWAS CET duty by HS code + VAT 15%, NHIL 2.5% & GETFund 2.5% on CIF + Duty (verify via Tema Duty Calculator).",
    compliance: "GRA ICUMS clearance, GSA EasyPASS pre-shipment conformity on regulated electrical/lighting items, 230V/50Hz Type G.",
    turnkeyNote: "Full turnkey delivery available in Ghana — on-site measurement, Tema clearing partners & installation supervision via our Accra office.",
    marketHref: "/markets/ghana"
  },
  {
    id: "nigeria",
    label: "Nigeria (Lagos — Apapa / Tin Can / Lekki)",
    transit: "27–39 days port-to-port",
    dutyNote: "Nigeria Customs tariff by HS code; open Form M early with locked pro forma invoice & HS schedule.",
    compliance: "SONCAP Product Certificate (PC) + Shipment Certificate (SC) for regulated tiles, sanitaryware, doors & lighting; PAAR before arrival.",
    turnkeyNote: "China-side design, Foshan sourcing, QC & phased 40HQ export; Lagos clearing agent & local contractor handle clearance and site fitting.",
    marketHref: "/markets/west-africa"
  },
  {
    id: "francophone-wa",
    label: "Côte d'Ivoire / Senegal / Togo (Abidjan / Dakar / Lomé)",
    transit: "30–45 days sea freight",
    dutyNote: "ECOWAS CET duty assessed via your local transitaire at destination port.",
    compliance: "Côte d'Ivoire FDI + VoC + OIC BSC; Senegal BSC; Togo BESC — all prepared before loading with bilingual French/English packing lists.",
    turnkeyNote: "China-side design, Foshan sourcing, QC & phased 40HQ export; local transitaire clears and your artisans install with remote drawings & WhatsApp support.",
    marketHref: "/fr/cote-d-ivoire"
  },
  {
    id: "latam-pacific",
    label: "Latin America Pacific & FTA (Mexico, Panama, Costa Rica, Colombia, Ecuador, Peru, Chile)",
    transit: "18–38 days sea freight",
    dutyNote: "Preferential or 0% customs duty on qualifying goods under China FTAs with Chile (0% Form F), Peru, Costa Rica & Ecuador; verify Mexico/Colombia HS codes locally.",
    compliance: "Lock exact destination voltage (110–127V/60Hz in MX/PA/CR/CO/EC vs 220V/60Hz in PE vs 220V/50Hz in CL), NOM/RETIE/SEC electrical checks & marine-grade coastal hardware.",
    turnkeyNote: "China-side remote design, Foshan sourcing, QC & phased 40HQ export; local customs broker & contractor handle import clearance and installation.",
    marketHref: "/markets/caribbean-latin-america"
  },
  {
    id: "caribbean-atlantic",
    label: "Caribbean & Atlantic South America (Dominican Rep., Jamaica, Trinidad, Brazil)",
    transit: "28–45 days sea freight",
    dutyNote: "Duties vary by destination (CARICOM CET in Jamaica/Trinidad, DR-CAFTA/local rates in Dominican Republic, Brazil Mercosur/II+IPI+ICMS) — confirm HS codes with your broker.",
    compliance: "Specify transshipment-proof crating (Panama hub routing), marine-grade 316 coastal hardware, UV-stable outdoor finishes & 110V/60Hz or Brazil 127V/220V specs.",
    turnkeyNote: "China-side remote design, Foshan sourcing, QC & phased 40HQ export; local import clearance and on-site installation by your local team.",
    marketHref: "/markets/caribbean-latin-america"
  },
  {
    id: "other",
    label: "Europe / North America / Other Markets",
    transit: "25–40 days sea freight",
    dutyNote: "Furniture & lighting generally carry milder duties; EU/US buyers must verify anti-dumping / Section 301 tariffs on ceramic tiles first.",
    compliance: "Specify destination voltage (110V/60Hz or 230V/50Hz), fire-retardant upholstery standards (BS 5852 / CAL 117) and reinforced export crating.",
    turnkeyNote: "China-side remote design, Foshan sourcing, QC & export documentation; local import clearance and installation by your local team.",
    marketHref: "/source-from-china/hotel-ff-e"
  }
];

function formatUsd(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export function HotelFfeBudgetCalculator() {
  const [rooms, setRooms] = useState<number>(30);
  const [tierId, setTierId] = useState<HotelTier["id"]>("midrange");
  const [marketId, setMarketId] = useState<string>("australia");
  const [includePublicAreas, setIncludePublicAreas] = useState<boolean>(true);
  const [includeBathTiles, setIncludeBathTiles] = useState<boolean>(true);
  const [includeLightingCurtains, setIncludeLightingCurtains] = useState<boolean>(true);
  const [includeAtticStock, setIncludeAtticStock] = useState<boolean>(true);
  const trackedInteractRef = useRef(false);

  function markInteract() {
    if (trackedInteractRef.current) return;
    trackedInteractRef.current = true;
    trackEvent("calculator_interact", {
      event_category: "engagement",
      calculator: "hotel_ffe_budget",
      source_page: "/tools/hotel-ffe-budget-calculator"
    });
  }

  const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[1];
  const market = MARKETS.find((m) => m.id === marketId) ?? MARKETS[0];

  // Scope multiplier relative to full standard guestroom + bathroom + lighting package (1.0)
  const guestroomShare = 0.56;
  const bathTilesShare = includeBathTiles ? 0.28 : 0;
  const lightingShare = includeLightingCurtains ? 0.16 : 0;
  const roomScopeFactor = guestroomShare + bathTilesShare + lightingShare;

  const publicFactor = includePublicAreas ? 0.18 : 0;
  const atticFactor = includeAtticStock ? 0.05 : 0;

  const guestroomLow = rooms * tier.perKeyLow * roomScopeFactor;
  const guestroomHigh = rooms * tier.perKeyHigh * roomScopeFactor;

  const publicLow = rooms * tier.perKeyLow * publicFactor;
  const publicHigh = rooms * tier.perKeyHigh * publicFactor;

  const subtotalLow = guestroomLow + publicLow;
  const subtotalHigh = guestroomHigh + publicHigh;

  const totalLow = subtotalLow * (1 + atticFactor);
  const totalHigh = subtotalHigh * (1 + atticFactor);

  const effectivePerKeyLow = totalLow / Math.max(rooms, 1);
  const effectivePerKeyHigh = totalHigh / Math.max(rooms, 1);

  // Volume estimate (40HQ usable ~66 m³)
  const roomCbm = rooms * tier.cbmPerKey * (0.65 + (includeBathTiles ? 0.2 : 0) + (includeLightingCurtains ? 0.15 : 0));
  const publicCbm = includePublicAreas ? rooms * 0.95 : 0;
  const totalCbm = (roomCbm + publicCbm) * (1 + atticFactor);
  const containers40hq = Math.max(1, Math.ceil(totalCbm / 66));

  const waMessage = `Hi Decoropic, I used your Hotel FF&E Budget Calculator: ${rooms} keys (${tier.label}), destination ${market.label}, indicative FOB budget ${formatUsd(totalLow)}–${formatUsd(totalHigh)} (~${containers40hq} × 40HQ). I'd like an itemised FF&E BOQ & shipping plan.`;

  return (
    <div
      onChangeCapture={markInteract}
      onClickCapture={(e) => {
        if ((e.target as Element | null)?.closest("button")) markInteract();
      }}
      className="grid grid-cols-1 gap-8 lg:grid-cols-12"
    >
      {/* Left: Inputs */}
      <div className="rounded-xl border border-brand-pine-dark/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <label htmlFor="hotel-rooms" className="text-sm font-bold uppercase tracking-[0.16em] text-brand-pine-dark">
              1. Room Count (Keys)
            </label>
            <span className="rounded bg-brand-pine-dark px-3 py-1 text-sm font-bold text-brand-ivory">
              {rooms} Keys
            </span>
          </div>
          <input
            id="hotel-rooms"
            type="range"
            min={10}
            max={300}
            step={2}
            value={rooms}
            onChange={(e) => setRooms(Number(e.target.value))}
            className="mt-4 h-2 w-full cursor-pointer accent-brand-gold"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { label: "24-Key Boutique", val: 24 },
              { label: "50-Key Business", val: 50 },
              { label: "100-Key 4-Star", val: 100 },
              { label: "200-Key Resort", val: 200 }
            ].map((preset) => (
              <button
                key={preset.val}
                type="button"
                onClick={() => setRooms(preset.val)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  rooms === preset.val
                    ? "border-brand-gold bg-brand-gold/15 text-brand-pine-dark"
                    : "border-brand-pine-dark/15 text-brand-pine-dark/70 hover:border-brand-gold"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 border-t border-brand-pine-dark/10 pt-6">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-pine-dark">
            2. Hotel Standard &amp; Finish Tier
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {TIERS.map((t) => {
              const active = t.id === tierId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTierId(t.id)}
                  className={`rounded-lg border p-4 text-left transition-all ${
                    active
                      ? "border-brand-gold bg-[#f7f3ec] ring-1 ring-brand-gold"
                      : "border-brand-pine-dark/15 bg-white hover:border-brand-gold/60"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">{t.stars}</p>
                  <p className="mt-1 font-bold text-brand-pine-dark">{t.label}</p>
                  <p className="mt-1 text-xs text-brand-pine-dark/70">
                    {formatUsd(t.perKeyLow)}–{formatUsd(t.perKeyHigh)}/key
                  </p>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-brand-pine-dark/70">{tier.specSummary}</p>
        </div>

        <div className="mb-6 border-t border-brand-pine-dark/10 pt-6">
          <label htmlFor="hotel-market" className="mb-2 block text-sm font-bold uppercase tracking-[0.16em] text-brand-pine-dark">
            3. Destination Market &amp; Port
          </label>
          <select
            id="hotel-market"
            value={marketId}
            onChange={(e) => setMarketId(e.target.value)}
            className="w-full rounded-lg border border-brand-pine-dark/20 bg-white px-4 py-3 text-sm text-brand-pine-dark focus:border-brand-gold focus:outline-none"
          >
            {MARKETS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="border-t border-brand-pine-dark/10 pt-6">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-pine-dark">
            4. Package Scope Inclusions
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-pine-dark/10 bg-[#f7f3ec]/60 p-3">
              <input type="checkbox" checked readOnly className="mt-1 accent-brand-gold" />
              <span className="text-xs leading-relaxed text-brand-pine-dark">
                <strong>Guestroom Casegoods &amp; Beds</strong> (included base: beds, headboards, desks, wardrobes, seating)
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-pine-dark/10 p-3 hover:border-brand-gold/50">
              <input
                type="checkbox"
                checked={includeBathTiles}
                onChange={(e) => setIncludeBathTiles(e.target.checked)}
                className="mt-1 accent-brand-gold"
              />
              <span className="text-xs leading-relaxed text-brand-pine-dark">
                <strong>Bathroom Sanitary &amp; Single-Batch Tiles</strong> (WCs, vanities, showers, porcelain floor/wall tiles)
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-pine-dark/10 p-3 hover:border-brand-gold/50">
              <input
                type="checkbox"
                checked={includeLightingCurtains}
                onChange={(e) => setIncludeLightingCurtains(e.target.checked)}
                className="mt-1 accent-brand-gold"
              />
              <span className="text-xs leading-relaxed text-brand-pine-dark">
                <strong>Hospitality Lighting &amp; Blackout Curtains</strong> (downlights, bedside lamps, sheers &amp; tracks)
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-pine-dark/10 p-3 hover:border-brand-gold/50">
              <input
                type="checkbox"
                checked={includePublicAreas}
                onChange={(e) => setIncludePublicAreas(e.target.checked)}
                className="mt-1 accent-brand-gold"
              />
              <span className="text-xs leading-relaxed text-brand-pine-dark">
                <strong>Lobby, Reception &amp; Restaurant (+18%)</strong> (reception desk, lounge sofas, dining sets, feature lighting)
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-pine-dark/10 p-3 hover:border-brand-gold/50 sm:col-span-2">
              <input
                type="checkbox"
                checked={includeAtticStock}
                onChange={(e) => setIncludeAtticStock(e.target.checked)}
                className="mt-1 accent-brand-gold"
              />
              <span className="text-xs leading-relaxed text-brand-pine-dark">
                <strong>Recommended 5% Attic Stock</strong> (extra single-batch tiles, hinges, door hardware &amp; LED drivers for maintenance)
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Right: Instant Output Summary */}
      <div className="flex flex-col justify-between rounded-xl bg-brand-pine-dark p-6 text-brand-ivory shadow-lg sm:p-8 lg:col-span-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
            Indicative FOB Foshan Estimate (2026–2027)
          </p>
          <p
            className="mt-3 text-brand-ivory"
            style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.75rem, 3vw, 2.35rem)", fontWeight: 700, lineHeight: 1.15 }}
          >
            {formatUsd(totalLow)} – {formatUsd(totalHigh)}
          </p>
          <p className="mt-2 text-sm text-brand-ivory/75">
            Whole-property average:{" "}
            <strong className="text-brand-gold">
              {formatUsd(effectivePerKeyLow)} – {formatUsd(effectivePerKeyHigh)} / key
            </strong>
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 border-y border-brand-ivory/15 py-5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-brand-ivory/60">Est. Container Volume</p>
              <p className="mt-1 text-lg font-bold text-brand-ivory">
                {containers40hq} × 40HQ
              </p>
              <p className="text-xs text-brand-ivory/65">~{Math.round(totalCbm)} m³ packed</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-brand-ivory/60">Sea Transit</p>
              <p className="mt-1 text-lg font-bold text-brand-ivory">{market.transit}</p>
              <p className="text-xs text-brand-ivory/65">+ 50–80d prod &amp; QC</p>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-xs leading-relaxed text-brand-ivory/80">
            <div className="flex justify-between border-b border-brand-ivory/10 pb-2">
              <span>Guestrooms ({rooms} keys)</span>
              <span className="font-semibold text-brand-ivory">
                {formatUsd(guestroomLow)} – {formatUsd(guestroomHigh)}
              </span>
            </div>
            {includePublicAreas && (
              <div className="flex justify-between border-b border-brand-ivory/10 pb-2">
                <span>Lobby &amp; Restaurant Public Areas</span>
                <span className="font-semibold text-brand-ivory">
                  {formatUsd(publicLow)} – {formatUsd(publicHigh)}
                </span>
              </div>
            )}
            {includeAtticStock && (
              <div className="flex justify-between border-b border-brand-ivory/10 pb-2">
                <span>5% Single-Batch Attic Stock</span>
                <span className="font-semibold text-brand-ivory">Included</span>
              </div>
            )}
          </div>

          <div className="mt-5 rounded-lg bg-white/5 p-4 text-xs leading-relaxed text-brand-ivory/80">
            <p className="font-bold uppercase tracking-wider text-brand-gold">Destination Duty &amp; Compliance</p>
            <p className="mt-1.5">{market.dutyNote}</p>
            <p className="mt-1.5">{market.compliance}</p>
            <p className="mt-2 border-t border-brand-ivory/10 pt-2 text-brand-ivory/70">{market.turnkeyNote}</p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={WHATSAPP_LINK(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-brand-gold px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.18em] text-brand-pine-dark transition-colors hover:bg-brand-gold/90"
          >
            Send This Estimate on WhatsApp →
          </a>
          <div className="flex flex-wrap justify-between gap-2 text-xs">
            <Link href="/contact?type=commercial" className="text-brand-ivory/85 underline underline-offset-2 hover:text-brand-gold">
              Upload Room Schedule / BOQ
            </Link>
            <Link href={market.marketHref} className="text-brand-gold underline underline-offset-2 hover:text-brand-ivory">
              Market Guide →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
