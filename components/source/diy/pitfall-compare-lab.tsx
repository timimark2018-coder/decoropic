"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  MoveHorizontal
} from "lucide-react";
import type { Locale } from "@/content/types";
import { diySourcingContent } from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { HandDrawnLine, Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function PitfallCompareLab({ locale }: Props) {
  const { pitfalls } = diySourcingContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const [position, setPosition] = useState(50);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const active = pitfalls.items[activeIdx] ?? pitfalls.items[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, Math.round(raw))));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section
      id="diy-lab"
      className="relative scroll-mt-36 bg-[#f7f3ec] py-20 lg:py-24"
    >
      <div className="container-wide max-w-[1180px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[760px]">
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
                ━━ {t(pitfalls.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.85rem, 3.5vw, 2.95rem)",
                  fontWeight: 700,
                  lineHeight: 1.12
                }}
              >
                {t(pitfalls.title, locale)}
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-4 max-w-[180px]">
                <HandDrawnLine
                  variant="wave"
                  height={16}
                  color="var(--brand-gold)"
                  strokeWidth={1.3}
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <p className="max-w-[400px] text-sm leading-[1.7] text-brand-pine-dark/75">
              {t(pitfalls.intro, locale)}
            </p>
          </Reveal>
        </div>

        {/* 4 Case Selector Tabs */}
        <div
          role="tablist"
          aria-label={locale === "zh" ? "四大采购对比案例" : "Four sourcing contrast cases"}
          className="mt-9 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {pitfalls.items.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveIdx(idx);
                  setPosition(50);
                }}
                className={`group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all ${
                  isActive
                    ? "border-brand-gold bg-brand-pine-dark text-brand-ivory shadow-[0_12px_28px_rgba(17,40,36,0.16)]"
                    : "border-brand-pine-dark/12 bg-white text-brand-pine-dark hover:border-brand-gold/60"
                }`}
              >
                <span
                  className={`font-serif text-lg font-bold leading-none ${
                    isActive ? "text-brand-gold" : "text-brand-gold/80"
                  }`}
                >
                  {item.numeral}
                </span>
                <span className="text-[0.84rem] font-semibold leading-snug">
                  {t(item.shortTab, locale)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Optical Comparison Workbench */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT 7 COLS: Interactive Optical Before / After Curtain Slider */}
          <div className="flex flex-col lg:col-span-7">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-brand-gold/35 bg-brand-pine-dark shadow-[0_20px_50px_rgba(17,40,36,0.14)] touch-none"
            >
              {/* RIGHT / UNDERNEATH LAYER: WITH DECOROPIC (GOOD) */}
              <Image
                src={active.goodImage}
                alt={t(active.goodAlt, locale)}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="pointer-events-none object-cover"
                priority={activeIdx === 0}
              />

              {/* LEFT / CLIPPED OVERLAY: WITHOUT COORDINATION (BAD) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - position}% 0 0)`
                }}
              >
                <Image
                  src={active.badImage}
                  alt={t(active.badAlt, locale)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              {/* Floating Top Labels */}
              <span
                className="pointer-events-none absolute left-3.5 top-3.5 z-10 rounded-full bg-brand-pine-dark/90 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-ivory backdrop-blur-sm"
                style={{ opacity: position > 18 ? 1 : 0.25 }}
              >
                {t(active.badLabel, locale)}
              </span>

              <span
                className="pointer-events-none absolute right-3.5 top-3.5 z-10 rounded-full bg-brand-gold px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-pine-dark shadow-sm"
                style={{ opacity: position < 82 ? 1 : 0.25 }}
              >
                {t(active.goodLabel, locale)}
              </span>

              {/* Vertical Gold Divider + Drag Handle */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-brand-gold shadow-[0_0_16px_rgba(174,146,96,0.9)]"
                style={{ left: `${position}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brand-gold bg-brand-pine-dark text-brand-gold shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                  <MoveHorizontal size={18} strokeWidth={2.2} />
                </div>
              </div>

              {/* Bottom Drag Hint */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-brand-pine-dark/80 px-3.5 py-1 text-[0.68rem] font-medium tracking-wide text-brand-ivory/90 backdrop-blur-sm">
                {locale === "zh"
                  ? "← 左右拖动滑块实时对比 →"
                  : "← Drag slider to compare live →"}
              </div>
            </div>

            {/* Accessible Range Control + Quick Snap Buttons */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-pine-dark/10 bg-white px-4 py-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPosition(92)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    position >= 80
                      ? "bg-brand-pine-dark text-brand-ivory"
                      : "bg-[#f7f3ec] text-brand-pine-dark/75 hover:bg-brand-gold/20"
                  }`}
                >
                  {locale === "zh" ? "看风险实景" : "Inspect Risk"}
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(50)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    position > 20 && position < 80
                      ? "bg-brand-gold text-brand-pine-dark"
                      : "bg-[#f7f3ec] text-brand-pine-dark/75 hover:bg-brand-gold/20"
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(8)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    position <= 20
                      ? "bg-brand-pine-dark text-brand-gold"
                      : "bg-[#f7f3ec] text-brand-pine-dark/75 hover:bg-brand-gold/20"
                  }`}
                >
                  {locale === "zh" ? "看 Decoropic 方案" : "Inspect Solution"}
                </button>
              </div>

              <label className="flex items-center gap-2 text-[0.72rem] font-semibold text-brand-pine-dark/60">
                <span className="sr-only">
                  {locale === "zh" ? "调整对比滑块位置" : "Adjust before/after split position"}
                </span>
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  className="h-1.5 w-28 cursor-pointer accent-[#ae9260]"
                />
              </label>
            </div>
          </div>

          {/* RIGHT 5 COLS: High-Density Diagnostic Field Dossier */}
          <div className="flex flex-col justify-between rounded-2xl border border-brand-pine-dark/12 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-brand-gold">
                  {locale === "zh" ? `实景档案 #${active.numeral}` : `Case Study #${active.numeral}`}
                </span>
                <span className="text-xs font-medium text-brand-pine-dark/45">
                  {activeIdx + 1} / {pitfalls.items.length}
                </span>
              </div>

              <h3
                className="text-brand-pine-dark mb-2.5"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.35rem, 2vw, 1.65rem)",
                  fontWeight: 700,
                  lineHeight: 1.2
                }}
              >
                {t(active.title, locale)}
              </h3>

              <p className="text-sm leading-[1.65] text-brand-pine-dark/70">
                {t(active.subtitle, locale)}
              </p>

              {/* Side-by-Side Structured Contrast Cards */}
              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-brand-pine-dark/12 bg-[#f7f3ec] p-4">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-pine-dark/80">
                      <AlertTriangle size={14} className="text-brand-gold-deep" />
                      {t(active.badLabel, locale)}
                    </span>
                    <span className="rounded bg-brand-pine-dark/10 px-2 py-0.5 text-[0.68rem] font-bold text-brand-pine-dark">
                      {t(active.metricBefore, locale)}
                    </span>
                  </div>
                  <p className="text-[0.86rem] leading-[1.6] text-brand-pine-dark/75">
                    {t(active.badDetail, locale)}
                  </p>
                </div>

                <div className="rounded-xl border border-brand-gold/55 bg-brand-pine-dark p-4 text-brand-ivory">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-gold">
                      <CheckCircle2 size={14} />
                      {t(active.goodLabel, locale)}
                    </span>
                    <span className="rounded bg-brand-gold/20 px-2 py-0.5 text-[0.68rem] font-bold text-brand-gold">
                      {t(active.metricAfter, locale)}
                    </span>
                  </div>
                  <p className="text-[0.86rem] leading-[1.6] text-brand-ivory/90">
                    {t(active.goodDetail, locale)}
                  </p>
                </div>
              </div>
            </div>

            {/* Insider Knowledge Pro-Tip */}
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-brand-gold/30 bg-[#efe7d9]/75 p-4">
              <Lightbulb
                size={18}
                className="mt-0.5 shrink-0 text-brand-gold-deep"
                strokeWidth={2}
              />
              <p className="text-[0.82rem] leading-[1.6] text-brand-pine-dark/90">
                {t(active.proTip, locale)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
