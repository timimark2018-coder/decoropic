"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Plus } from "lucide-react";
import type { Locale } from "@/content/types";
import { partnersContent } from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { HandDrawnLine, Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function PartnerEmpowermentStudio({ locale }: Props) {
  const { empowerment } = partnersContent;
  const [isBacked, setIsBacked] = useState<boolean>(true);
  const [activeId, setActiveId] = useState<string>(empowerment.pillars[0].id);

  const active =
    empowerment.pillars.find((p) => p.id === activeId) ?? empowerment.pillars[0];

  const sim = empowerment.scopeSimulator;

  return (
    <section
      id="partners-empowerment"
      className="scroll-mt-36 bg-[#f7f3ec] py-24 lg:py-32"
    >
      <div className="container-wide max-w-[1160px]">
        {/* Clean Editorial Header */}
        <div className="max-w-[720px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.76rem",
                fontWeight: 600,
                letterSpacing: "0.26em",
                textTransform: "uppercase"
              }}
            >
              {t(empowerment.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h2
              className="text-brand-ink"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2rem, 3.8vw, 3.1rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.02em"
              }}
            >
              {t(empowerment.title, locale)}
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-5 max-w-[170px]">
              <HandDrawnLine
                variant="wave"
                height={16}
                color="var(--brand-gold)"
                strokeWidth={1.3}
              />
            </div>
          </Reveal>
        </div>

        {/* Light, Minimalist Deal-Scope Switcher Bar (Pure White Gallery Sheet) */}
        <div className="mt-12 rounded-2xl border border-brand-line/80 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-brand-line/60 pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-serif text-3xl font-bold text-brand-ink sm:text-4xl">
                {isBacked ? "100%" : "22%"}
              </span>
              <span className="ml-3 text-sm text-brand-ink/65">
                {isBacked
                  ? t(sim.backedNote, locale)
                  : t(sim.soloNote, locale)}
              </span>
            </div>

            <div className="inline-flex self-start rounded-full border border-brand-line bg-[#f7f3ec] p-1 sm:self-auto">
              <button
                type="button"
                onClick={() => setIsBacked(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  !isBacked
                    ? "bg-white text-brand-ink shadow-sm"
                    : "text-brand-ink/55 hover:text-brand-ink"
                }`}
              >
                {t(sim.soloLabel, locale)}
              </button>
              <button
                type="button"
                onClick={() => setIsBacked(true)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isBacked
                    ? "bg-brand-gold text-brand-ink shadow-sm"
                    : "text-brand-ink/55 hover:text-brand-ink"
                }`}
              >
                {t(sim.backedLabel, locale)}
              </button>
            </div>
          </div>

          {/* Sleek Gold Progress Hairline + 8 Clean Trade Chips */}
          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#efe7d9]">
            <div
              className="h-full rounded-full bg-brand-gold transition-all duration-500"
              style={{ width: isBacked ? "100%" : "22%" }}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {sim.trades.map((tr, i) => {
              const activeTrade = isBacked || tr.solo;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs transition-all duration-300 ${
                    activeTrade
                      ? "border-brand-gold/55 bg-[#faf8f4] font-medium text-brand-ink"
                      : "border-brand-line/50 bg-white text-brand-ink/30 line-through"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      activeTrade ? "bg-brand-gold" : "bg-brand-line"
                    }`}
                  />
                  <span className="truncate">{t(tr.label, locale)}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Gallery Lookbook: Left Uncluttered Photo | Right Clean 6-Row Hairline Index */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 6 COLS: Gallery Frame */}
          <div className="lg:sticky lg:top-36 lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-brand-line/75 bg-white p-3 shadow-[0_20px_50px_rgba(22,33,31,0.06)]">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#efe7d9]">
                {empowerment.pillars.map((p) => (
                  <Image
                    key={p.id}
                    src={p.image}
                    alt={t(p.imageAlt, locale)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-500 ${
                      p.id === active.id
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  />
                ))}
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-brand-ink backdrop-blur-sm">
                  {active.numeral} · {t(active.impactBadge, locale)}
                </span>
              </div>
              <figcaption className="px-2 pt-3.5 pb-1 text-xs leading-relaxed text-brand-ink/65">
                {t(active.caption, locale)}
              </figcaption>
            </figure>
          </div>

          {/* RIGHT 6 COLS: Minimalist Numbered Hairline Index (Only 1 Row Expanded at a Time) */}
          <div className="divide-y divide-brand-line border-y border-brand-line lg:col-span-6">
            {empowerment.pillars.map((pillar) => {
              const isOpen = pillar.id === active.id;
              return (
                <div key={pillar.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => setActiveId(pillar.id)}
                    onClick={() => setActiveId(pillar.id)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-serif text-base font-bold transition-colors ${
                          isOpen ? "text-brand-gold" : "text-brand-ink/35"
                        }`}
                      >
                        {pillar.numeral}
                      </span>
                      <div>
                        <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">
                          {t(pillar.phase, locale)}
                        </span>
                        <h3
                          className="mt-0.5 text-brand-ink"
                          style={{
                            fontFamily: "var(--serif)",
                            fontSize: "clamp(1.12rem, 1.6vw, 1.32rem)",
                            fontWeight: 700,
                            lineHeight: 1.28
                          }}
                        >
                          {t(pillar.title, locale)}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 border-brand-gold bg-brand-gold text-brand-ink"
                          : "border-brand-line text-brand-ink/45"
                      }`}
                    >
                      <Plus size={14} />
                    </span>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-3.5 pl-9">
                        <p className="text-[0.92rem] leading-[1.7] text-brand-ink/75">
                          {t(pillar.summary, locale)}
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {pillar.deliverables[locale].map((d) => (
                            <span
                              key={d}
                              className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/45 bg-white px-3 py-1 text-xs font-medium text-brand-ink"
                            >
                              <Check size={12} className="text-brand-gold-deep" strokeWidth={2.4} />
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
