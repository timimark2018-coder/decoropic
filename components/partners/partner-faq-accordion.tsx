"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Locale } from "@/content/types";
import { partnersContent } from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function PartnerFaqAccordion({ locale }: Props) {
  const { faqs } = partnersContent;
  const [openKey, setOpenKey] = useState<string>(faqs.items[0].question.en);

  return (
    <section
      id="partners-faq"
      className="scroll-mt-36 bg-[#f7f3ec] py-24 lg:py-32"
    >
      <div className="container-wide max-w-[920px]">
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
            {t(faqs.eyebrow, locale)}
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h2
            className="text-brand-ink mb-12"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2rem, 3.6vw, 2.85rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em"
            }}
          >
            {t(faqs.title, locale)}
          </h2>
        </Reveal>

        {/* Pure Editorial Hairline Rows — Zero Box Clutter */}
        <div className="divide-y divide-brand-line border-y border-brand-line">
          {faqs.items.map((faq, idx) => {
            const key = faq.question.en;
            const isOpen = openKey === key;
            return (
              <div key={key} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? "" : key)}
                  className="flex w-full items-center justify-between gap-6 text-left"
                >
                  <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                    <span className="font-serif text-sm font-bold text-brand-gold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="text-brand-ink"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "clamp(1.06rem, 1.5vw, 1.24rem)",
                        fontWeight: 700,
                        lineHeight: 1.35
                      }}
                    >
                      {t(faq.question, locale)}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden rounded-full border border-brand-line bg-white px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-brand-gold-deep sm:inline-block">
                      {t(faq.tag, locale)}
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 border-brand-gold bg-brand-gold text-brand-ink"
                          : "border-brand-line text-brand-ink/45"
                      }`}
                    >
                      <Plus size={14} />
                    </span>
                  </div>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3.5 pl-8 pr-6 text-[0.94rem] leading-[1.72] text-brand-ink/75">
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
