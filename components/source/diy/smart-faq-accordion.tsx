"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  type FaqCategory,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function SmartFaqAccordion({ locale }: Props) {
  const { faqs } = diySourcingContent;
  const [filter, setFilter] = useState<FaqCategory | "all">("all");
  const [openKey, setOpenKey] = useState<string>(faqs.items[0].question.en);

  const visibleItems =
    filter === "all"
      ? faqs.items
      : faqs.items.filter((item) => item.category === filter);

  return (
    <section
      id="diy-faq"
      className="relative scroll-mt-36 bg-[#f7f3ec] py-20 lg:py-24"
    >
      <div className="container-wide max-w-[980px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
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
                ━━ {t(faqs.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-pine-dark max-w-[680px]"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.8rem, 3.3vw, 2.65rem)",
                  fontWeight: 700,
                  lineHeight: 1.15
                }}
              >
                {t(faqs.title, locale)}
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {faqs.categories.map((cat) => {
            const isActive = filter === cat.id;
            const count =
              cat.id === "all"
                ? faqs.items.length
                : faqs.items.filter((i) => i.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilter(cat.id);
                  const firstMatch =
                    cat.id === "all"
                      ? faqs.items[0]
                      : faqs.items.find((i) => i.category === cat.id);
                  if (firstMatch) setOpenKey(firstMatch.question.en);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-brand-pine-dark text-brand-ivory shadow-sm"
                    : "border border-brand-pine-dark/15 bg-white text-brand-pine-dark/75 hover:border-brand-gold"
                }`}
              >
                <span>{t(cat.label, locale)}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[0.65rem] ${
                    isActive
                      ? "bg-brand-gold text-brand-pine-dark"
                      : "bg-[#efe7d9] text-brand-pine-dark/70"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Smooth Accessible Accordion */}
        <div className="mt-6 space-y-3">
          {visibleItems.map((faq, idx) => {
            const itemKey = faq.question.en;
            const isOpen = openKey === itemKey;
            return (
              <div
                key={itemKey}
                className={`overflow-hidden rounded-2xl border transition-all ${
                  isOpen
                    ? "border-brand-gold bg-white shadow-[0_12px_30px_rgba(17,40,36,0.07)]"
                    : "border-brand-pine-dark/10 bg-white/80 hover:border-brand-gold/55"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? "" : itemKey)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-serif text-sm font-bold text-brand-gold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="text-brand-pine-dark"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "clamp(1.02rem, 1.45vw, 1.2rem)",
                        fontWeight: 700,
                        lineHeight: 1.35
                      }}
                    >
                      {t(faq.question, locale)}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? "rotate-180 border-brand-gold bg-brand-pine-dark text-brand-gold"
                        : "border-brand-pine-dark/15 bg-[#f7f3ec] text-brand-pine-dark/65"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr"
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-brand-pine-dark/8 px-5 pt-3.5 pb-5 text-[0.94rem] leading-[1.75] text-brand-pine-dark/80 sm:px-6 sm:pl-14">
                      {t(faq.answer, locale)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
