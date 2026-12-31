"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  type PriorityRegionId,
  partnersContent
} from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

const FOSHAN_COORDS = { x: 525, y: 175 };
const GHANA_COORDS = { x: 315, y: 225 };

type Props = {
  locale: Locale;
};

export function GlobalRegionRadar({ locale }: Props) {
  const { regions } = partnersContent;
  const [activeId, setActiveId] = useState<PriorityRegionId>("middle-east");

  const active =
    regions.items.find((r) => r.id === activeId) ?? regions.items[0];

  return (
    <section
      id="partners-regions"
      className="scroll-mt-36 bg-[#f7f3ec] py-24 lg:py-32"
    >
      <div className="container-wide max-w-[1160px]">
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
            {t(regions.eyebrow, locale)}
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h2
            className="text-brand-ink mb-10 max-w-[780px]"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2rem, 3.6vw, 2.95rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em"
            }}
          >
            {t(regions.title, locale)}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT 7 COLS: Warm Champagne & Ivory Architectural Monograph Atlas (NO HEAVY GREEN!) */}
          <div className="flex flex-col justify-between rounded-2xl border border-brand-line/80 bg-white p-5 shadow-[0_18px_46px_rgba(22,33,31,0.04)] sm:p-7 lg:col-span-7">
            <div className="relative w-full overflow-hidden rounded-xl border border-brand-line/50 bg-[#faf7f1] p-2">
              <svg
                viewBox="0 0 660 340"
                className="h-auto w-full"
                role="img"
                aria-label="Global partner corridors map"
              >
                {[85, 170, 255].map((y) => (
                  <line
                    key={y}
                    x1="20"
                    y1={y}
                    x2="640"
                    y2={y}
                    stroke="#e6dfd2"
                    strokeDasharray="3 5"
                  />
                ))}
                {[165, 330, 495].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="20"
                    x2={x}
                    y2="320"
                    stroke="#e6dfd2"
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Warm Linen Continent Silhouettes */}
                <path
                  d="M 85 85 C 125 65, 200 72, 225 115 C 215 150, 185 170, 165 198 C 195 215, 225 240, 215 288 C 195 316, 168 324, 154 308 C 145 275, 132 238, 138 205 C 110 175, 76 135, 85 85 Z"
                  fill="#ede5d7"
                  stroke="#d9cebc"
                  strokeWidth="1"
                />
                <path
                  d="M 278 72 C 330 62, 390 72, 415 110 C 392 135, 372 145, 355 158 C 390 172, 405 210, 385 268 C 365 308, 342 320, 326 296 C 312 260, 290 232, 286 196 C 282 155, 265 115, 278 72 Z"
                  fill="#ede5d7"
                  stroke="#d9cebc"
                  strokeWidth="1"
                />
                <path
                  d="M 405 110 C 455 82, 550 86, 595 130 C 605 168, 575 210, 535 232 C 495 235, 455 218, 422 208 C 395 195, 388 165, 405 110 Z"
                  fill="#ede5d7"
                  stroke="#d9cebc"
                  strokeWidth="1"
                />
                <path
                  d="M 522 272 C 555 260, 602 268, 612 298 C 605 322, 565 328, 532 318 C 512 306, 510 286, 522 272 Z"
                  fill="#ede5d7"
                  stroke="#d9cebc"
                  strokeWidth="1"
                />

                {/* Fine Gold Trade Arcs */}
                {regions.items.map((r) => {
                  const isActive = r.id === activeId;
                  const midX = (FOSHAN_COORDS.x + r.coords.x) / 2;
                  const midY =
                    Math.min(FOSHAN_COORDS.y, r.coords.y) -
                    (r.id === "europe-na" || r.id === "caribbean-latam" ? 56 : 26);
                  const d = `M ${FOSHAN_COORDS.x} ${FOSHAN_COORDS.y} Q ${midX} ${midY} ${r.coords.x} ${r.coords.y}`;
                  return (
                    <path
                      key={r.id}
                      d={d}
                      fill="none"
                      stroke={isActive ? "#ae9260" : "rgba(22,33,31,0.18)"}
                      strokeWidth={isActive ? 2.2 : 1}
                      className={isActive ? "diy-route-flow" : undefined}
                      strokeDasharray={isActive ? undefined : "3 5"}
                    />
                  );
                })}

                {/* Ghana 20-Year Hub Pin */}
                <g>
                  <circle
                    cx={GHANA_COORDS.x}
                    cy={GHANA_COORDS.y}
                    r="5"
                    fill="#16211f"
                    stroke="#ae9260"
                    strokeWidth="2"
                  />
                  <text
                    x={GHANA_COORDS.x - 10}
                    y={GHANA_COORDS.y + 4}
                    fill="#16211f"
                    fontSize="9.5"
                    fontWeight="700"
                    textAnchor="end"
                  >
                    {locale === "zh" ? "加纳 20年标杆" : "Ghana 20-Yr Hub"}
                  </text>
                </g>

                {/* Foshan HQ Pin */}
                <g>
                  <circle
                    cx={FOSHAN_COORDS.x}
                    cy={FOSHAN_COORDS.y}
                    r="12"
                    fill="rgba(174,146,96,0.22)"
                  />
                  <circle
                    cx={FOSHAN_COORDS.x}
                    cy={FOSHAN_COORDS.y}
                    r="6.5"
                    fill="#ae9260"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={FOSHAN_COORDS.x + 12}
                    y={FOSHAN_COORDS.y + 3}
                    fill="#8c744a"
                    fontSize="10"
                    fontWeight="800"
                    letterSpacing="1"
                  >
                    FOSHAN HQ
                  </text>
                </g>

                {/* 6 Interactive Region Nodes */}
                {regions.items.map((r) => {
                  const isActive = r.id === activeId;
                  const labelAbove = r.id === "europe-na" || r.id === "middle-east";
                  const labelY = labelAbove ? r.coords.y - 13 : r.coords.y + 21;
                  return (
                    <g
                      key={r.id}
                      onClick={() => setActiveId(r.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(r.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={r.coords.x}
                          cy={r.coords.y}
                          r="15"
                          fill="rgba(174,146,96,0.3)"
                          className="diy-beacon-pulse"
                        />
                      )}
                      <circle
                        cx={r.coords.x}
                        cy={r.coords.y}
                        r={isActive ? 8 : 5.5}
                        fill={isActive ? "#ae9260" : "#ffffff"}
                        stroke="#ae9260"
                        strokeWidth="2"
                      />
                      <text
                        x={r.coords.x}
                        y={labelY}
                        fill={isActive ? "#16211f" : "rgba(22,33,31,0.68)"}
                        fontSize="10.5"
                        fontWeight={isActive ? "700" : "500"}
                        textAnchor="middle"
                      >
                        {t(r.shortName, locale)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Clean Minimal Region Selector Strip */}
            <div className="mt-4 flex flex-wrap gap-2">
              {regions.items.map((r) => {
                const isActive = r.id === activeId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveId(r.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-brand-gold text-brand-ink"
                        : "bg-[#f7f3ec] text-brand-ink/65 hover:text-brand-ink"
                    }`}
                  >
                    {t(r.shortName, locale)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT 5 COLS: Clean White Hairline Spec Sheet + Ghana Photo Strip */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="flex-1 rounded-2xl border border-brand-line/80 bg-white p-7">
              <div className="flex items-baseline justify-between gap-2 border-b border-brand-line pb-4">
                <h3
                  className="text-brand-ink"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.45rem",
                    fontWeight: 700
                  }}
                >
                  {t(active.name, locale)}
                </h3>
                <span className="text-xs font-semibold text-brand-gold-deep">
                  {t(active.transit, locale)}
                </span>
              </div>

              <dl className="divide-y divide-brand-line/70 text-sm">
                <div className="py-3.5">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-gold-deep">
                    {locale === "zh" ? "重点招募城市" : "Priority Cities"}
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {active.cities[locale].map((c) => (
                      <span
                        key={c}
                        className="rounded bg-[#f7f3ec] px-2.5 py-0.5 text-xs font-medium text-brand-ink"
                      >
                        {c}
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-gold-deep">
                    {locale === "zh" ? "高频项目类型" : "Core Project Demand"}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-brand-ink/80">
                    {t(active.projects, locale)}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-gold-deep">
                    {locale === "zh" ? "招募对象" : "Partners Sought"}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-brand-ink/80">
                    {t(active.roles, locale)}
                  </dd>
                </div>

                <div className="pt-3.5">
                  <dt className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-brand-gold-deep">
                    {locale === "zh" ? "合规与标准支持" : "Compliance & Standards"}
                  </dt>
                  <dd className="mt-1 font-medium text-brand-ink">
                    {t(active.standards, locale)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 pt-2">
                <a
                  href="#partners-apply"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("partners:select-region", {
                        detail: active.name[locale]
                      })
                    )
                  }
                  className="inline-flex items-center gap-1.5 border-b border-brand-gold pb-0.5 font-serif text-xs font-bold uppercase tracking-[0.14em] text-brand-ink transition-colors hover:text-brand-gold-deep"
                >
                  <span>
                    {locale === "zh"
                      ? `申请「${active.shortName.zh}」认证名额`
                      : `Apply for ${active.shortName.en}`}
                  </span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>

            {/* Clean Photo-Backed Ghana Proof Card */}
            <div className="flex items-center gap-4 rounded-2xl border border-brand-line/80 bg-white p-4">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#efe7d9]">
                <Image
                  src={regions.ghanaProof.image}
                  alt={t(regions.ghanaProof.badge, locale)}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-brand-gold-deep">
                  {t(regions.ghanaProof.badge, locale)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-brand-ink/75">
                  {t(regions.ghanaProof.text, locale)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
