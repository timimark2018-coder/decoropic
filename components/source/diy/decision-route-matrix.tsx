"use client";

import { useState } from "react";
import {
  BadgeDollarSign,
  Building2,
  Check,
  Clock,
  FileCheck2,
  RotateCw,
  Scale,
  ShieldCheck,
  Ship
} from "lucide-react";
import type { Locale } from "@/content/types";
import {
  type RouteScoreKey,
  type WalkAwayIconKey,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

const WALK_AWAY_ICONS: Record<WalkAwayIconKey, typeof Building2> = {
  factory: Building2,
  pricing: BadgeDollarSign,
  compare: Scale,
  samples: FileCheck2,
  milestone: ShieldCheck,
  roadmap: Ship
};

const SCORE_KEYS: RouteScoreKey[] = [
  "cost",
  "cohesion",
  "compliance",
  "timeSaved",
  "qcShield"
];

type Props = {
  locale: Locale;
};

export function DecisionRouteMatrix({ locale }: Props) {
  const { decisionMatrix } = diySourcingContent;
  const [selectedMetric, setSelectedMetric] = useState<RouteScoreKey | "all">("all");
  const [tappedFlip, setTappedFlip] = useState<string | null>(null);

  return (
    <section
      id="diy-matrix"
      className="relative scroll-mt-36 bg-[#efe7d9] py-20 lg:py-24"
    >
      <div className="container-wide max-w-[1180px]">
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
                ━━ {t(decisionMatrix.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.85rem, 3.4vw, 2.85rem)",
                  fontWeight: 700,
                  lineHeight: 1.12
                }}
              >
                {t(decisionMatrix.title, locale)}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <p className="max-w-[420px] text-sm leading-[1.7] text-brand-pine-dark/75">
              {t(decisionMatrix.subtitle, locale)}
            </p>
          </Reveal>
        </div>

        {/* Interactive Dimension Focus Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedMetric("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedMetric === "all"
                ? "bg-brand-pine-dark text-brand-ivory"
                : "border border-brand-pine-dark/15 bg-[#f7f3ec] text-brand-pine-dark/75 hover:border-brand-gold"
            }`}
          >
            {locale === "zh" ? "全部 5 项维度" : "All 5 Dimensions"}
          </button>
          {SCORE_KEYS.map((key) => {
            const isActive = selectedMetric === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedMetric(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-brand-gold text-brand-pine-dark shadow-sm"
                    : "border border-brand-pine-dark/15 bg-[#f7f3ec] text-brand-pine-dark/75 hover:border-brand-gold"
                }`}
              >
                {t(decisionMatrix.scoreLabels[key], locale)}
              </button>
            );
          })}
        </div>

        {/* 3-Way Quantified Route Scorecard */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {decisionMatrix.columns.map((col, idx) => (
            <Reveal key={col.id} delay={idx * 70}>
              <div
                className={`flex h-full flex-col rounded-2xl p-6 transition-all sm:p-7 ${
                  col.highlight
                    ? "border-2 border-brand-gold bg-brand-pine-dark text-brand-ivory shadow-[0_20px_48px_rgba(17,40,36,0.18)]"
                    : "border border-brand-pine-dark/12 bg-[#f7f3ec] text-brand-pine-dark"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] ${
                      col.highlight
                        ? "bg-brand-gold text-brand-pine-dark"
                        : "border border-brand-pine-dark/18 bg-white text-brand-pine-dark/75"
                    }`}
                  >
                    {t(col.badge, locale)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[0.72rem] font-semibold ${
                      col.highlight ? "text-brand-gold" : "text-brand-pine-dark/60"
                    }`}
                  >
                    <Clock size={12} />
                    {t(col.timeDemand, locale)}
                  </span>
                </div>

                <h3
                  className={
                    col.highlight ? "text-brand-ivory mb-4" : "text-brand-pine-dark mb-4"
                  }
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    lineHeight: 1.25
                  }}
                >
                  {t(col.title, locale)}
                </h3>

                {/* 5-Bar Visual Capability Meters */}
                <div className="space-y-2.5 border-y border-current/12 py-4">
                  {SCORE_KEYS.map((key) => {
                    const score = col.scores[key];
                    const dimmed =
                      selectedMetric !== "all" && selectedMetric !== key;
                    return (
                      <div
                        key={key}
                        className={`transition-opacity duration-300 ${
                          dimmed ? "opacity-35" : "opacity-100"
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between text-[0.75rem]">
                          <span
                            className={
                              col.highlight
                                ? "font-medium text-brand-ivory/85"
                                : "font-medium text-brand-pine-dark/80"
                            }
                          >
                            {t(decisionMatrix.scoreLabels[key], locale)}
                          </span>
                          <span
                            className={`font-serif font-bold ${
                              col.highlight ? "text-brand-gold" : "text-brand-pine-dark"
                            }`}
                          >
                            {score}.0 / 5
                          </span>
                        </div>
                        <div
                          className={`h-1.5 w-full overflow-hidden rounded-full ${
                            col.highlight
                              ? "bg-brand-ivory/15"
                              : "bg-brand-pine-dark/10"
                          }`}
                        >
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              col.highlight
                                ? "bg-brand-gold"
                                : score >= 4
                                  ? "bg-brand-pine-dark/75"
                                  : "bg-brand-gold/70"
                            }`}
                            style={{ width: `${(score / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Crisp Best-For & Key Trade-Off */}
                <div className="mt-4 space-y-2 text-[0.83rem] leading-[1.6]">
                  <p className={col.highlight ? "text-brand-ivory/90" : "text-brand-pine-dark/85"}>
                    <strong className={col.highlight ? "text-brand-gold" : "text-brand-pine-dark"}>
                      {locale === "zh" ? "最适合：" : "Best for: "}
                    </strong>
                    {t(col.bestFor, locale)}
                  </p>
                  <p className={col.highlight ? "text-brand-ivory/75" : "text-brand-pine-dark/70"}>
                    <strong className={col.highlight ? "text-brand-ivory" : "text-brand-pine-dark"}>
                      {locale === "zh" ? "注意点：" : "Trade-off: "}
                    </strong>
                    {t(col.tradeoff, locale)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 6 Tangible Deliverables — 3D Hover / Tap Flip Bento Strip */}
        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3
              className="text-brand-pine-dark"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)",
                fontWeight: 700
              }}
            >
              {t(decisionMatrix.deliverablesHeading, locale)}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-deep">
              <RotateCw size={13} />
              {locale === "zh" ? "3D 交互翻转卡片" : "Interactive 3D Flip Deck"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {decisionMatrix.deliverables.map((item) => {
              const Icon = WALK_AWAY_ICONS[item.icon];
              const isTapped = tappedFlip === item.numeral;
              return (
                <button
                  key={item.numeral}
                  type="button"
                  data-flipped={isTapped ? "true" : "false"}
                  onClick={() =>
                    setTappedFlip((prev) =>
                      prev === item.numeral ? null : item.numeral
                    )
                  }
                  className="flip-card group block h-[196px] w-full cursor-pointer rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  <div className="flip-card-inner">
                    {/* FRONT FACE */}
                    <div className="flip-card-face flip-card-front flex flex-col justify-between rounded-xl border border-brand-pine-dark/10 bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-gold/35 bg-[#f7f3ec] text-brand-pine-dark">
                          <Icon size={21} strokeWidth={1.65} />
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-lg font-bold text-brand-gold">
                            {item.numeral}
                          </span>
                          <RotateCw
                            size={13}
                            className="text-brand-pine-dark/30 transition-colors group-hover:text-brand-gold"
                          />
                        </div>
                      </div>

                      <div>
                        <h4
                          className="text-brand-pine-dark"
                          style={{
                            fontFamily: "var(--serif)",
                            fontSize: "1.18rem",
                            fontWeight: 700,
                            lineHeight: 1.25
                          }}
                        >
                          {t(item.title, locale)}
                        </h4>
                        <p className="mt-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-brand-gold-deep">
                          {t(item.tagline, locale)}
                        </p>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="flip-card-face flip-card-back flex flex-col justify-between rounded-xl border-2 border-brand-gold bg-brand-pine-dark p-6 text-brand-ivory shadow-[0_18px_36px_rgba(17,40,36,0.22)]">
                      <div className="flex items-center justify-between border-b border-brand-gold/30 pb-2">
                        <span className="font-serif text-sm font-bold text-brand-ivory">
                          {t(item.title, locale)}
                        </span>
                        <span className="font-serif text-xs font-bold text-brand-gold">
                          {item.numeral}
                        </span>
                      </div>
                      <p className="text-[0.83rem] leading-[1.62] text-brand-ivory/90">
                        {t(item.body, locale)}
                      </p>
                      <div className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brand-gold">
                        <Check size={13} strokeWidth={2.4} />
                        <span>{t(item.tagline, locale)}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
