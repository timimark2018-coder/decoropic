"use client";

import { useState } from "react";
import {
  CalendarDays,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sun,
  Sunset
} from "lucide-react";
import type { Locale } from "@/content/types";
import { diySourcingContent } from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function FoshanJourneyMap({ locale }: Props) {
  const { itinerary } = diySourcingContent;
  const [activeIdx, setActiveIdx] = useState(0);

  const activeDay = itinerary.days[activeIdx] ?? itinerary.days[0];

  const routePath = itinerary.days
    .map((d, idx) => `${idx === 0 ? "M" : "L"} ${d.coords.x} ${d.coords.y}`)
    .join(" ");

  const activeSubPath = itinerary.days
    .slice(0, activeIdx + 1)
    .map((d, idx) => `${idx === 0 ? "M" : "L"} ${d.coords.x} ${d.coords.y}`)
    .join(" ");

  return (
    <section
      id="diy-journey"
      className="relative scroll-mt-36 overflow-hidden bg-brand-pine-dark py-20 text-brand-ivory lg:py-24"
    >
      {/* Subtle Architectural Blueprint Grid Background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(174,146,96,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(174,146,96,0.18) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />

      <div className="container-wide relative z-10 max-w-[1180px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[740px]">
            <Reveal>
              <p
                className="text-brand-gold mb-3"
                style={{
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase"
                }}
              >
                ━━ {t(itinerary.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-ivory"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.85rem, 3.5vw, 2.95rem)",
                  fontWeight: 700,
                  lineHeight: 1.12
                }}
              >
                {t(itinerary.title, locale)}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <p className="max-w-[420px] text-sm leading-[1.7] text-brand-ivory/75">
              {t(itinerary.intro, locale)}
            </p>
          </Reveal>
        </div>

        {/* Horizontal 5-Day Stepper Tabs */}
        <div className="mt-9 grid grid-cols-5 gap-2">
          {itinerary.days.map((d, idx) => {
            const isActive = idx === activeIdx;
            const isVisited = idx < activeIdx;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex flex-col items-start rounded-xl border px-3 py-3 text-left transition-all sm:px-4 ${
                  isActive
                    ? "border-brand-gold bg-brand-gold text-brand-pine-dark shadow-[0_10px_28px_rgba(174,146,96,0.28)]"
                    : isVisited
                      ? "border-brand-gold/40 bg-[#173530] text-brand-ivory hover:border-brand-gold"
                      : "border-brand-ivory/15 bg-[#0d1f1c] text-brand-ivory/70 hover:border-brand-gold/50 hover:text-brand-ivory"
                }`}
              >
                <span
                  className={`font-serif text-xs font-bold tracking-wider sm:text-sm ${
                    isActive ? "text-brand-pine-dark" : "text-brand-gold"
                  }`}
                >
                  {d.day}
                </span>
                <span className="mt-1 hidden truncate w-full text-[0.75rem] font-semibold md:block">
                  {t(d.hubShort, locale)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Map + Day Console Grid */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT 6 COLS: Custom Greater Bay Area Architectural SVG Map */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-gold/30 bg-[#0c1d1a] p-5 sm:p-6 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brand-gold">
                {locale === "zh"
                  ? "大湾区核心建材家具产业带"
                  : "Greater Bay Area Sourcing Belt"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/35 bg-brand-gold/10 px-3 py-1 text-[0.7rem] font-semibold text-brand-gold">
                <Car size={12} />
                {t(activeDay.driveTime, locale)}
              </span>
            </div>

            <div className="relative w-full flex-1">
              <svg
                viewBox="0 0 540 380"
                className="h-auto w-full"
                role="img"
                aria-label={
                  locale === "zh"
                    ? "广州白云机场、佛山南庄、顺德总部、乐从家具城与中山古镇 5 天采购路线交互地图"
                    : "Interactive 5-day sourcing map across Guangzhou CAN Airport, Nanzhuang, Shunde HQ, Lecong and Zhongshan Guzhen"
                }
              >
                {/* Pearl River stylized waterway */}
                <path
                  d="M 110 20 C 165 95, 290 120, 365 205 C 415 262, 465 305, 515 365"
                  fill="none"
                  stroke="rgba(174, 146, 96, 0.14)"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <path
                  d="M 60 220 C 155 215, 235 235, 315 265 C 375 288, 435 320, 495 360"
                  fill="none"
                  stroke="rgba(174, 146, 96, 0.10)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Subtle concentric radius around Shunde HQ */}
                <circle
                  cx="330"
                  cy="192"
                  r="90"
                  fill="none"
                  stroke="rgba(174,146,96,0.16)"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="330"
                  cy="192"
                  r="160"
                  fill="none"
                  stroke="rgba(174,146,96,0.10)"
                  strokeDasharray="3 6"
                />

                {/* Geographic Watermark Labels */}
                <text
                  x="450"
                  y="44"
                  fill="rgba(247,243,236,0.35)"
                  fontSize="10"
                  letterSpacing="2"
                  textAnchor="middle"
                >
                  GUANGZHOU
                </text>
                <text
                  x="130"
                  y="115"
                  fill="rgba(247,243,236,0.32)"
                  fontSize="10"
                  letterSpacing="2"
                  textAnchor="middle"
                >
                  FOSHAN WEST
                </text>
                <text
                  x="420"
                  y="360"
                  fill="rgba(247,243,236,0.32)"
                  fontSize="10"
                  letterSpacing="2"
                  textAnchor="middle"
                >
                  ZHONGSHAN
                </text>

                {/* Full 5-day subtle base route */}
                <path
                  d={routePath}
                  fill="none"
                  stroke="rgba(247, 243, 236, 0.22)"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                />

                {/* Animated active gold progress route */}
                {activeIdx > 0 && (
                  <path
                    d={activeSubPath}
                    fill="none"
                    stroke="#ae9260"
                    strokeWidth="2.8"
                    className="diy-route-flow"
                  />
                )}

                {/* Interactive Hub Nodes */}
                {itinerary.days.map((d, idx) => {
                  const isActive = idx === activeIdx;
                  const isDone = idx < activeIdx;
                  const labelOnLeft = idx === 0 || idx === 2 || idx === 3;
                  const labelX = labelOnLeft ? d.coords.x - 18 : d.coords.x + 18;
                  const textAnchor = labelOnLeft ? "end" : "start";

                  return (
                    <g
                      key={d.day}
                      onClick={() => setActiveIdx(idx)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIdx(idx);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={d.coords.x}
                          cy={d.coords.y}
                          r="17"
                          fill="rgba(174, 146, 96, 0.35)"
                          className="diy-beacon-pulse"
                        />
                      )}

                      <circle
                        cx={d.coords.x}
                        cy={d.coords.y}
                        r={isActive ? 11 : 8}
                        fill={
                          isActive
                            ? "#ae9260"
                            : isDone
                              ? "#1c3833"
                              : "#112824"
                        }
                        stroke="#ae9260"
                        strokeWidth={isActive ? 2.5 : 1.6}
                      />

                      <text
                        x={d.coords.x}
                        y={d.coords.y + 3.5}
                        fill={isActive ? "#112824" : "#f7f3ec"}
                        fontSize="9"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {idx + 1}
                      </text>

                      {/* Hub Caption */}
                      <text
                        x={labelX}
                        y={d.coords.y - 4}
                        fill={isActive ? "#ae9260" : "rgba(247,243,236,0.72)"}
                        fontSize="10"
                        fontWeight="700"
                        letterSpacing="1.2"
                        textAnchor={textAnchor}
                      >
                        {d.day.toUpperCase()}
                      </text>
                      <text
                        x={labelX}
                        y={d.coords.y + 11}
                        fill={isActive ? "#f7f3ec" : "rgba(247,243,236,0.62)"}
                        fontSize="11.5"
                        fontWeight={isActive ? "700" : "500"}
                        textAnchor={textAnchor}
                      >
                        {t(d.hubShort, locale)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-brand-ivory/12 pt-3 text-[0.75rem] text-brand-ivory/65">
              <span>
                {locale === "zh"
                  ? "点击地图任意节点切换当日详情"
                  : "Click any hub node to inspect that day's stops"}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={locale === "zh" ? "上一天" : "Previous day"}
                  onClick={() =>
                    setActiveIdx((prev) =>
                      prev === 0 ? itinerary.days.length - 1 : prev - 1
                    )
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-ivory/25 text-brand-ivory transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label={locale === "zh" ? "下一天" : "Next day"}
                  onClick={() =>
                    setActiveIdx((prev) =>
                      prev === itinerary.days.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-ivory/25 text-brand-ivory transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 6 COLS: Synchronized Day-by-Day Field Briefing Console */}
          <div className="flex flex-col justify-between rounded-2xl border border-brand-gold/30 bg-[#17332e] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-brand-ivory/15 pb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-3.5 py-1 font-serif text-sm font-bold text-brand-pine-dark">
                  <CalendarDays size={14} />
                  {activeDay.day}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold">
                  <MapPin size={13} />
                  {t(activeDay.hub, locale)}
                </span>
              </div>

              <h3
                className="text-brand-ivory mb-3.5"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.3rem, 2.2vw, 1.7rem)",
                  fontWeight: 700,
                  lineHeight: 1.22
                }}
              >
                {t(activeDay.title, locale)}
              </h3>

              {/* Focus Tags */}
              <div className="mb-5 flex flex-wrap gap-2">
                {activeDay.focusTags[locale].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-brand-gold/35 bg-[#0e221e] px-3 py-1 text-[0.72rem] font-semibold text-brand-gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Morning & Afternoon Cards */}
              <div className="space-y-3.5">
                <div className="rounded-xl border border-brand-ivory/12 bg-[#102622] p-4">
                  <p className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-gold">
                    <Sun size={14} />
                    {t(activeDay.morningLabel, locale)}
                  </p>
                  <p className="text-[0.9rem] leading-[1.65] text-brand-ivory/88">
                    {t(activeDay.morning, locale)}
                  </p>
                </div>

                <div className="rounded-xl border border-brand-ivory/12 bg-[#102622] p-4">
                  <p className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-gold">
                    <Sunset size={14} />
                    {t(activeDay.afternoonLabel, locale)}
                  </p>
                  <p className="text-[0.9rem] leading-[1.65] text-brand-ivory/88">
                    {t(activeDay.afternoon, locale)}
                  </p>
                </div>
              </div>
            </div>

            {/* Locked Daily Outcome Banner */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-gold/45 bg-brand-gold/12 px-4 py-3.5">
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-brand-gold"
              />
              <p className="text-[0.88rem] font-semibold leading-[1.55] text-brand-ivory">
                {locale === "zh" ? "当日交付成果：" : "Day Deliverable: "}
                <span className="font-normal text-brand-ivory/90">
                  {t(activeDay.outcome, locale)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
