"use client";

import { useState } from "react";
import type { Locale } from "@/content/types";
import { partnersContent } from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function CollaborationSopFlow({ locale }: Props) {
  const { sop } = partnersContent;
  const [activeIdx, setActiveIdx] = useState(0);

  const active = sop.stages[activeIdx] ?? sop.stages[0];

  return (
    <section
      id="partners-sop"
      className="scroll-mt-36 bg-white py-24 lg:py-32"
    >
      <div className="container-wide max-w-[1160px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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
                {t(sop.eyebrow, locale)}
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
                {t(sop.title, locale)}
              </h2>
            </Reveal>
          </div>

          {/* Minimal Legend */}
          <div className="flex flex-wrap items-center gap-5 text-xs text-brand-ink/65">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-brand-ink/50 bg-white" />
              {locale === "zh" ? "当地伙伴主导" : "Local Partner"}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
              {locale === "zh" ? "佛山总部主导" : "Foshan HQ"}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-gold bg-[#f7f3ec]" />
              {locale === "zh" ? "双方协同" : "Joint Team"}
            </span>
          </div>
        </div>

        {/* Minimalist Gold-Line 7-Node Timeline */}
        <div className="relative mt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute left-6 right-6 top-5 hidden h-px bg-brand-line lg:block"
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {sop.stages.map((st, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group relative flex flex-col items-start text-left lg:items-center lg:text-center"
                >
                  <span
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border font-serif text-sm font-bold transition-all ${
                      isSelected
                        ? "scale-110 border-brand-gold bg-brand-gold text-brand-ink shadow-[0_8px_24px_rgba(174,146,96,0.3)]"
                        : st.owner === "hq"
                          ? "border-brand-gold/60 bg-[#faf7f0] text-brand-gold-deep group-hover:border-brand-gold"
                          : "border-brand-line bg-white text-brand-ink/70 group-hover:border-brand-gold"
                    }`}
                  >
                    {st.step}
                  </span>

                  <span
                    className={`mt-3 text-xs font-semibold tracking-wide transition-colors ${
                      isSelected
                        ? "text-brand-ink"
                        : "text-brand-ink/55 group-hover:text-brand-ink"
                    }`}
                  >
                    {t(st.shortTitle, locale)}
                  </span>

                  <span className="mt-0.5 text-[0.66rem] uppercase tracking-[0.12em] text-brand-gold-deep/80">
                    {t(st.ownerLabel, locale)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Hairline 3-Column Inspection Sheet (Airy Warm Ivory Surface) */}
        <div className="mt-12 rounded-2xl border border-brand-line/80 bg-[#faf8f4] p-7 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-brand-line pb-5">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-2xl font-bold text-brand-gold">
                {active.step}
              </span>
              <h3
                className="text-brand-ink"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.3rem, 2.1vw, 1.65rem)",
                  fontWeight: 700
                }}
              >
                {t(active.title, locale)}
              </h3>
            </div>
            <span className="rounded-full border border-brand-gold/50 bg-white px-3.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand-gold-deep">
              {t(active.ownerLabel, locale)}
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                {locale === "zh" ? "核心动作" : "Action"}
              </p>
              <p className="mt-2 text-[0.92rem] leading-[1.68] text-brand-ink/80">
                {t(active.action, locale)}
              </p>
            </div>

            <div className="md:border-l md:border-brand-line md:pl-8">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                {locale === "zh" ? "签收凭证" : "Sign-Off Proof"}
              </p>
              <p className="mt-2 text-[0.92rem] font-medium leading-[1.68] text-brand-ink">
                {t(active.proof, locale)}
              </p>
            </div>

            <div className="md:border-l md:border-brand-line md:pl-8">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                {locale === "zh" ? "防扯皮保障" : "Zero-Dispute Rule"}
              </p>
              <p className="mt-2 text-[0.92rem] leading-[1.68] text-brand-ink/80">
                {t(active.safeguard, locale)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
