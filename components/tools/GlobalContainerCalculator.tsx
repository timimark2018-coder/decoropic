"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics/gtag";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

type PortProfile = {
  id: string;
  region: string;
  label: string;
  transitDays: string;
  totalWeeks: string;
  complianceNote: string;
  marketLink: string;
};

const PORTS: PortProfile[] = [
  {
    id: "sydney",
    region: "Australia",
    label: "Sydney / Melbourne / Brisbane, Australia",
    transitDays: "14–20 days",
    totalWeeks: "7–11 weeks",
    complianceNote: "ChAFTA Certificate of Origin (0% duty on qualifying goods), ISPM-15 timber packing, WaterMark (plumbing) & RCM (electrical).",
    marketLink: "/markets/australia"
  },
  {
    id: "fremantle",
    region: "Australia",
    label: "Fremantle (Perth), Australia",
    transitDays: "16–24 days",
    totalWeeks: "7–11 weeks",
    complianceNote: "ChAFTA Certificate of Origin, DAFF biosecurity compliance, WaterMark & RCM checks before production.",
    marketLink: "/markets/australia"
  },
  {
    id: "dubai",
    region: "Middle East (GCC)",
    label: "Jebel Ali / Khalifa Port, UAE",
    transitDays: "16–25 days",
    totalWeeks: "7–11 weeks",
    complianceNote: "Low ~5% GCC standard duty; check ESMA electrical/lighting requirements and UV-stable outdoor finishes.",
    marketLink: "/markets/middle-east"
  },
  {
    id: "saudi",
    region: "Middle East (GCC)",
    label: "Jeddah / Dammam, Saudi Arabia",
    transitDays: "14–20 days",
    totalWeeks: "7–11 weeks",
    complianceNote: "Confirm SABER / SASO product conformity certificates and 230V/50Hz Type G ratings prior to shipment.",
    marketLink: "/markets/middle-east"
  },
  {
    id: "sea-sg-my",
    region: "Southeast Asia",
    label: "Singapore / Port Klang (Malaysia)",
    transitDays: "7–10 days",
    totalWeeks: "5–8 weeks",
    complianceNote: "Short South China sailing means factory production & QC set the schedule; specify humid-climate boards and hardware.",
    marketLink: "/markets/southeast-asia"
  },
  {
    id: "sea-vn-th",
    region: "Southeast Asia",
    label: "Ho Chi Minh (Cat Lai) / Laem Chabang (Thailand)",
    transitDays: "5–14 days",
    totalWeeks: "5–8 weeks",
    complianceNote: "Direct Shenzhen/Guangzhou sailings (5–7 days to Cat Lai); confirm ASEAN-China Form E with your broker.",
    marketLink: "/markets/southeast-asia"
  },
  {
    id: "tema",
    region: "West Africa",
    label: "Tema, Ghana (Decoropic Turnkey Base)",
    transitDays: "28–35 days",
    totalWeeks: "8–12 weeks",
    complianceNote: "Full turnkey delivery available via our Accra office; GRA ICUMS clearance and 230V/50Hz Type G standards.",
    marketLink: "/markets/ghana"
  },
  {
    id: "lagos",
    region: "West Africa",
    label: "Lagos (Apapa / Tin Can / Lekki), Nigeria",
    transitDays: "35–38 days",
    totalWeeks: "9–13 weeks",
    complianceNote: "Open Form M, obtain SONCAP certification for regulated building/electrical items and secure PAAR before arrival.",
    marketLink: "/markets/west-africa"
  },
  {
    id: "abidjan-lome",
    region: "West Africa",
    label: "Abidjan (Côte d'Ivoire) / Lomé (Togo)",
    transitDays: "30–45 days",
    totalWeeks: "9–13 weeks",
    complianceNote: "Côte d'Ivoire requires FDI, BSC & VoC (GUCE); Togo requires mandatory BESC cargo tracking note.",
    marketLink: "/markets/west-africa"
  },
  {
    id: "latam-mexico-ca",
    region: "Central America & Mexico",
    label: "Manzanillo / Lázaro Cárdenas (Mexico) · Balboa (Panama) · Caldera (Costa Rica)",
    transitDays: "18–32 days",
    totalWeeks: "8–12 weeks",
    complianceNote: "Lock 110–127V/60Hz Type A/B electrical specs; China–Costa Rica FTA Certificate of Origin available; verify Mexico NOM & Padrón de Importadores early.",
    marketLink: "/markets/caribbean-latin-america"
  },
  {
    id: "latam-andes-fta",
    region: "South America (FTA Pacific)",
    label: "Callao / Chancay (Peru) · San Antonio (Chile) · Guayaquil (Ecuador)",
    transitDays: "24–38 days",
    totalWeeks: "9–13 weeks",
    complianceNote: "China FTAs with Chile (0% Form F), Peru & Ecuador reduce customs duties on qualifying goods; confirm voltage (PE 220V/60Hz, CL 220V/50Hz SEC, EC 120V/60Hz).",
    marketLink: "/markets/caribbean-latin-america"
  },
  {
    id: "latam-caribbean",
    region: "Colombia & Caribbean",
    label: "Cartagena / Buenaventura (Colombia) · Kingston · Caucedo (DR) · Port of Spain",
    transitDays: "25–42 days",
    totalWeeks: "9–13 weeks",
    complianceNote: "Often transshipped via Panama — reinforced export crating, moisture desiccants, 110V/60Hz specs, RETIE (Colombia) & marine-grade 316 coastal hardware.",
    marketLink: "/markets/caribbean-latin-america"
  },
  {
    id: "latam-brazil",
    region: "South America (Atlantic)",
    label: "Santos / Itajaí / Paranaguá (Brazil)",
    transitDays: "32–42 days",
    totalWeeks: "10–14 weeks",
    complianceNote: "Confirm RADAR import license, exact NCM/HS tax simulation, INMETRO regulated lighting/electrical items and regional 127V vs 220V/60Hz specs before deposit.",
    marketLink: "/markets/caribbean-latin-america"
  }
];

type LoadItem = {
  id: string;
  label: string;
  unitLabel: string;
  cbmPerUnit: number;
  weightTonsPerUnit: number;
  defaultQty: number;
};

const LOAD_ITEMS: LoadItem[] = [
  { id: "tiles_100m2", label: "Porcelain Floor & Wall Tiles", unitLabel: "per 100 m²", cbmPerUnit: 2.2, weightTonsPerUnit: 2.3, defaultQty: 3 },
  { id: "kitchen_set", label: "Custom Kitchen Cabinets & Countertop", unitLabel: "kitchens", cbmPerUnit: 6.5, weightTonsPerUnit: 1.2, defaultQty: 1 },
  { id: "bathroom_set", label: "Complete Bathroom Set (Vanity, WC, Shower)", unitLabel: "bathrooms", cbmPerUnit: 2.0, weightTonsPerUnit: 0.35, defaultQty: 4 },
  { id: "wardrobe_set", label: "Fitted Bedroom Wardrobes", unitLabel: "bedrooms", cbmPerUnit: 3.0, weightTonsPerUnit: 0.45, defaultQty: 4 },
  { id: "doors_5", label: "Interior & Entrance Doors (with Frames)", unitLabel: "sets of 5 doors", cbmPerUnit: 2.5, weightTonsPerUnit: 0.4, defaultQty: 2 },
  { id: "windows_20m2", label: "Aluminium Windows & Sliding Doors", unitLabel: "per 20 m² glazing", cbmPerUnit: 3.2, weightTonsPerUnit: 0.55, defaultQty: 2 },
  { id: "furniture_room", label: "Hotel Guestroom / Villa Furniture Pack", unitLabel: "rooms", cbmPerUnit: 6.0, weightTonsPerUnit: 0.65, defaultQty: 4 },
  { id: "lighting_pack", label: "Architectural & Decorative Lighting", unitLabel: "project packs", cbmPerUnit: 2.0, weightTonsPerUnit: 0.2, defaultQty: 1 }
];

export function GlobalContainerCalculator() {
  const [portId, setPortId] = useState<string>("sydney");
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(LOAD_ITEMS.map((item) => [item.id, item.defaultQty]))
  );
  const trackedInteractRef = useRef(false);

  function markInteract() {
    if (trackedInteractRef.current) return;
    trackedInteractRef.current = true;
    trackEvent("calculator_interact", {
      event_category: "engagement",
      calculator: "global_container",
      source_page: "/tools/container-calculator"
    });
  }

  const selectedPort = PORTS.find((p) => p.id === portId) ?? PORTS[0];

  const totalCbm = LOAD_ITEMS.reduce((sum, item) => sum + (quantities[item.id] ?? 0) * item.cbmPerUnit, 0);
  const totalTons = LOAD_ITEMS.reduce((sum, item) => sum + (quantities[item.id] ?? 0) * item.weightTonsPerUnit, 0);

  const weightConstrained = totalTons > 24 && totalCbm <= 66;
  const recommendation =
    totalCbm === 0
      ? { title: "Add items to calculate", detail: "Use the + / − controls on the left to build your project material list." }
      : totalCbm <= 12 && totalTons <= 8
        ? {
            title: "LCL (Shared Container Consolidation)",
            detail: "Best for compact orders under ~12 m³; inspected and crated at our Foshan warehouse before export."
          }
        : totalCbm <= 28 && totalTons <= 22
          ? {
              title: "1 × 20GP Container (~28 m³ / 22t usable)",
              detail: "Ideal when dense materials like porcelain tiles or stone approach weight limits before volume."
            }
          : weightConstrained
            ? {
                title: `${Math.ceil(totalTons / 24)} × 20GP or Split 40HQ (Weight-Limited)`,
                detail: `Estimated cargo weight (~${totalTons.toFixed(1)} tons) exceeds a single container's ~24-ton payload — split heavy tiles across containers.`
              }
            : totalCbm <= 66
              ? {
                  title: "1 × 40HQ Container (~66–68 m³ usable)",
                  detail: "Lowest ocean freight cost per m³ for mixed villas, apartments or boutique hotel packages."
                }
              : {
                  title: `${Math.max(Math.ceil(totalCbm / 66), Math.ceil(totalTons / 26))} × 40HQ Containers (Phased)`,
                  detail: "Recommended to ship in phases aligned with floor-by-floor installation to avoid destination port demurrage."
                };

  const waMessage = `Hi Decoropic, I used your Global Container Calculator: Port=${selectedPort.label}, Est. Volume=${totalCbm.toFixed(1)} m³, Est. Weight=${totalTons.toFixed(1)} tons, Recommendation=${recommendation.title}. Can you review my drawings and quote a consolidated Foshan shipment?`;

  return (
    <div
      onChangeCapture={markInteract}
      onClickCapture={(e) => {
        if ((e.target as Element | null)?.closest("button")) markInteract();
      }}
      className="rounded-[8px] border border-brand-pine-dark/15 bg-white shadow-sm overflow-hidden"
    >
      {/* Destination selector bar */}
      <div className="border-b border-brand-pine-dark/10 bg-[#f7f3ec] p-6 sm:p-8">
        <label htmlFor="global-port-select" className="block text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          Step 1 · Select Destination Port
        </label>
        <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
          <select
            id="global-port-select"
            value={portId}
            onChange={(e) => setPortId(e.target.value)}
            className="w-full rounded-[4px] border border-brand-pine-dark/20 bg-white px-4 py-3.5 text-sm font-semibold text-brand-pine-dark focus:border-brand-gold focus:outline-none"
          >
            {PORTS.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.region}] {p.label}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-4 text-xs text-brand-pine-dark/80">
            <span className="rounded bg-white px-3 py-2 font-semibold border border-brand-pine-dark/10">
              Sea transit: <strong className="text-brand-pine-dark">{selectedPort.transitDays}</strong>
            </span>
            <span className="rounded bg-white px-3 py-2 font-semibold border border-brand-pine-dark/10">
              Order to port: <strong className="text-brand-pine-dark">{selectedPort.totalWeeks}</strong>
            </span>
          </div>
        </div>
        <p className="mt-3 text-xs leading-[1.7] text-brand-pine-dark/70">
          <strong>Import note:</strong> {selectedPort.complianceNote}{" "}
          <Link href={selectedPort.marketLink} className="font-semibold text-brand-pine-dark underline hover:text-brand-gold">
            View full market page →
          </Link>
        </p>
      </div>

      {/* Main calculator body */}
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-pine-dark/60">
            Step 2 · Build Your Consolidated Foshan Package
          </p>
          <div className="mt-4 space-y-3">
            {LOAD_ITEMS.map((item) => {
              const qty = quantities[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-[4px] border border-brand-pine-dark/10 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-brand-pine-dark">{item.label}</p>
                    <p className="text-xs text-brand-pine-dark/60">
                      ~{item.cbmPerUnit} m³ · ~{item.weightTonsPerUnit}t {item.unitLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantities((prev) => ({ ...prev, [item.id]: Math.max(0, (prev[item.id] ?? 0) - 1) }))}
                      className="h-8 w-8 rounded border border-brand-pine-dark/20 text-sm font-bold text-brand-pine-dark hover:border-brand-gold"
                      aria-label={`Decrease ${item.label}`}
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums text-brand-pine-dark">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQuantities((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }))}
                      className="h-8 w-8 rounded border border-brand-pine-dark/20 text-sm font-bold text-brand-pine-dark hover:border-brand-gold"
                      aria-label={`Increase ${item.label}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary panel */}
        <div className="flex flex-col justify-between rounded-[6px] bg-[#f7f3ec] p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Shipment Estimate</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded bg-white p-4 border border-brand-pine-dark/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-pine-dark/60">Volume</p>
                <p className="mt-1 text-2xl font-extrabold text-brand-pine-dark">{totalCbm.toFixed(1)} m³</p>
              </div>
              <div className="rounded bg-white p-4 border border-brand-pine-dark/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-pine-dark/60">Est. Weight</p>
                <p className="mt-1 text-2xl font-extrabold text-brand-pine-dark">{totalTons.toFixed(1)} t</p>
              </div>
            </div>

            <div className="mt-5 rounded-[4px] border-l-4 border-brand-gold bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-gold">Recommended Container</p>
              <p className="mt-1 text-base font-bold text-brand-pine-dark">{recommendation.title}</p>
              <p className="mt-2 text-sm leading-[1.6] text-brand-pine-dark/75">{recommendation.detail}</p>
            </div>

            <div className="mt-5 space-y-2 text-xs leading-[1.65] text-brand-pine-dark/70">
              <p>• <strong>Origin:</strong> Consolidated &amp; QC-checked at our Foshan warehouse (Shenzhen / Nansha export).</p>
              <p>• <strong>Destination:</strong> {selectedPort.label} ({selectedPort.transitDays} sea transit).</p>
              <p>• <strong>No SKU minimum:</strong> Combine tiles, kitchens, sanitaryware, lighting &amp; FF&amp;E under one B/L.</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href={WHATSAPP_LINK(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-[4px] bg-brand-pine-dark px-5 py-3.5 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-brand-gold hover:text-brand-pine-dark"
            >
              Send Container Plan on WhatsApp →
            </a>
            <Link
              href="/estimator"
              className="flex w-full items-center justify-center rounded-[4px] border border-brand-pine-dark/20 bg-white px-5 py-3 text-sm font-semibold text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold"
            >
              Estimate Material Budget (60 s)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
