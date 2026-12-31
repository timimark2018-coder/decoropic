"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  type PartnerPersonaId,
  type RadarAxisKey,
  partnersContent
} from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

const RADAR_AXES: RadarAxisKey[] = [
  "pitchSpeed",
  "dealSize",
  "tradeScope",
  "designFidelity",
  "marginSafety"
];

function polarPoint(cx: number, cy: number, radius: number, index: number, total: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return {
    x: Number((cx + radius * Math.cos(angle)).toFixed(1)),
    y: Number((cy + radius * Math.sin(angle)).toFixed(1))
  };
}

type Props = {
  locale: Locale;
};

export function PartnerPersonaDeck({ locale }: Props) {
  const { personas } = partnersContent;
  const [activeId, setActiveId] = useState<PartnerPersonaId>("contractor");

  useEffect(() => {
    const onSelect = (event: Event) => {
      const detail = (event as CustomEvent<PartnerPersonaId>).detail;
      if (
        detail === "contractor" ||
        detail === "designer" ||
        detail === "showroom"
      ) {
        setActiveId(detail);
      }
    };
    window.addEventListener("partners:select-persona", onSelect);
    return () =>
      window.removeEventListener("partners:select-persona", onSelect);
  }, []);

  const active =
    personas.items.find((p) => p.id === activeId) ?? personas.items[0];

  const cx = 175;
  const cy = 148;
  const maxR = 92;

  const soloPolygon = RADAR_AXES.map((key, i) => {
    const r = (active.radar[key].solo / 100) * maxR;
    const pt = polarPoint(cx, cy, r, i, RADAR_AXES.length);
    return `${pt.x},${pt.y}`;
  }).join(" ");

  const backedPolygon = RADAR_AXES.map((key, i) => {
    const r = (active.radar[key].backed / 100) * maxR;
    const pt = polarPoint(cx, cy, r, i, RADAR_AXES.length);
    return `${pt.x},${pt.y}`;
  }).join(" ");

  return (
    <section
      id="partners-personas"
      className="scroll-mt-36 bg-[#efe7d9] py-24 lg:py-32"
    >
      <div className="container-wide max-w-[1160px]">
        <div className="flex flex-col justify-between gap-6 border-b border-brand-line pb-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p
                className="text-brand-gold mb-3"
                style={{
                  fontSize: "0.76rem",
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase"
                }}
              >
                {t(personas.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-ink"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2rem, 3.6vw, 2.95rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em"
                }}
              >
                {t(personas.title, locale)}
              </h2>
            </Reveal>
          </div>

          {/* Clean Editorial Underline Tabs (No Chunky Green Boxes) */}
          <div className="flex flex-wrap gap-6">
            {personas.items.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`border-b-2 pb-2 font-serif text-sm font-bold tracking-wide transition-colors sm:text-base ${
                    isSelected
                      ? "border-brand-gold text-brand-ink"
                      : "border-transparent text-brand-ink/45 hover:text-brand-ink"
                  }`}
                >
                  {t(item.shortLabel, locale)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure White Gallery Sheet */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 rounded-2xl border border-brand-line/80 bg-white p-6 shadow-[0_20px_50px_rgba(22,33,31,0.05)] sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT 5 COLS: Light Architectural Fine-Line Gold Radar */}
          <div className="rounded-xl border border-brand-line/60 bg-[#faf8f4] p-5 lg:col-span-5">
            <div className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-ink/60">
              <span>{locale === "zh" ? "五维能力增幅" : "5-Axis Capacity Lift"}</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-brand-ink/30" />
                  {locale === "zh" ? "赋能前" : "Solo"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-brand-gold-deep">
                  <span className="h-2 w-2 rounded-full bg-brand-gold" />
                  {locale === "zh" ? "赋能后" : "Backed"}
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-center">
              <svg
                viewBox="0 0 350 286"
                className="h-auto w-full max-w-[330px]"
                role="img"
                aria-label="5-axis capability comparison radar"
              >
                {[0.25, 0.5, 0.75, 1].map((scale) => {
                  const ringPts = RADAR_AXES.map((_, i) => {
                    const pt = polarPoint(cx, cy, maxR * scale, i, RADAR_AXES.length);
                    return `${pt.x},${pt.y}`;
                  }).join(" ");
                  return (
                    <polygon
                      key={scale}
                      points={ringPts}
                      fill="none"
                      stroke="#e2dacd"
                      strokeWidth="1"
                    />
                  );
                })}

                {RADAR_AXES.map((axis, i) => {
                  const outer = polarPoint(cx, cy, maxR, i, RADAR_AXES.length);
                  return (
                    <line
                      key={axis}
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="#e2dacd"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Backed Warm Gold Polygon */}
                <polygon
                  points={backedPolygon}
                  fill="rgba(174, 146, 96, 0.18)"
                  stroke="#ae9260"
                  strokeWidth="2"
                  className="transition-all duration-500"
                />

                {/* Solo Subtle Ink Polygon */}
                <polygon
                  points={soloPolygon}
                  fill="rgba(22, 33, 31, 0.05)"
                  stroke="rgba(22, 33, 31, 0.38)"
                  strokeWidth="1.3"
                  strokeDasharray="3 3"
                  className="transition-all duration-500"
                />

                {RADAR_AXES.map((key, i) => {
                  const backedVal = active.radar[key].backed;
                  const pt = polarPoint(
                    cx,
                    cy,
                    (backedVal / 100) * maxR,
                    i,
                    RADAR_AXES.length
                  );
                  const labelPt = polarPoint(
                    cx,
                    cy,
                    maxR + 27,
                    i,
                    RADAR_AXES.length
                  );
                  return (
                    <g key={key}>
                      <circle cx={pt.x} cy={pt.y} r="3.5" fill="#ae9260" />
                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        fill="#16211f"
                        fontSize="10"
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {t(personas.radarLabels[key], locale)}
                      </text>
                      <text
                        x={labelPt.x}
                        y={labelPt.y + 12}
                        fill="#8c744a"
                        fontSize="9.5"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {active.radar[key].solo}% → {backedVal}%
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* RIGHT 7 COLS: Clean Spacious Typography + Two-Column Hairline Revenue Split */}
          <div className="lg:col-span-7">
            <h3
              className="text-brand-ink"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.45rem, 2.4vw, 1.9rem)",
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              {t(active.title, locale)}
            </h3>
            <p className="mt-2.5 text-[0.96rem] leading-[1.65] text-brand-ink/70">
              {t(active.subtitle, locale)}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-brand-line pt-7 sm:grid-cols-2">
              <div>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                  01
                </p>
                <h4
                  className="mt-1 mb-3 text-brand-ink"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.12rem",
                    fontWeight: 700
                  }}
                >
                  {t(active.streamA.title, locale)}
                </h4>
                <ul className="space-y-2">
                  {active.streamA.points[locale].map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[0.88rem] leading-[1.6] text-brand-ink/78"
                    >
                      <Check size={14} className="mt-1 shrink-0 text-brand-gold" strokeWidth={2.4} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:border-l sm:border-brand-line sm:pl-8">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                  02
                </p>
                <h4
                  className="mt-1 mb-3 text-brand-ink"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.12rem",
                    fontWeight: 700
                  }}
                >
                  {t(active.streamB.title, locale)}
                </h4>
                <ul className="space-y-2">
                  {active.streamB.points[locale].map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[0.88rem] leading-[1.6] text-brand-ink/78"
                    >
                      <Check size={14} className="mt-1 shrink-0 text-brand-gold" strokeWidth={2.4} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-2">
              <a
                href="#partners-apply"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("partners:select-persona", {
                      detail: active.id
                    })
                  )
                }
                className="inline-flex items-center gap-2 border-b border-brand-gold pb-1 font-serif text-sm font-bold uppercase tracking-[0.14em] text-brand-ink transition-colors hover:text-brand-gold-deep"
              >
                <span>
                  {locale === "zh" ? "申请此合作路径" : "Apply Under This Track"}
                </span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
