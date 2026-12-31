"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { Locale } from "@/content/types";
import { partnersContent } from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function PartnerCertificationFlow({ locale }: Props) {
  const { certification } = partnersContent;
  const [checkedIds, setCheckedIds] = useState<string[]>([
    "entity",
    "sop",
    "care",
    "ambition"
  ]);

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const scorePercent = Math.round(
    (checkedIds.length / certification.checks.length) * 100
  );

  return (
    <section
      id="partners-certification"
      className="scroll-mt-36 bg-[#efe7d9] py-24 lg:py-32"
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
            {t(certification.eyebrow, locale)}
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h2
            className="text-brand-ink mb-10 max-w-[720px]"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2rem, 3.6vw, 2.95rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em"
            }}
          >
            {t(certification.title, locale)}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-brand-line/80 bg-white p-7 shadow-[0_18px_46px_rgba(22,33,31,0.04)] sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT 6 COLS: Minimalist Interactive Readiness Checklist */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                {locale === "zh" ? "30 秒合作适配度自测" : "30-Second Partner Fit Check"}
              </p>

              <div className="divide-y divide-brand-line/70 border-y border-brand-line/70">
                {certification.checks.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggle(item.id)}
                      className="flex w-full items-center gap-3.5 py-4 text-left transition-opacity"
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          isChecked
                            ? "border-brand-gold bg-brand-gold text-brand-ink"
                            : "border-brand-line bg-white text-transparent"
                        }`}
                      >
                        <Check size={13} strokeWidth={2.6} />
                      </span>
                      <span
                        className={`text-[0.92rem] leading-snug ${
                          isChecked ? "font-medium text-brand-ink" : "text-brand-ink/45"
                        }`}
                      >
                        {t(item.label, locale)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Light Minimal Readiness Bar */}
            <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-[#faf8f4] px-5 py-4">
              <div className="flex-1">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-ink/70">
                    {locale === "zh" ? "匹配度" : "Fit Score"}
                  </span>
                  <span className="font-serif text-base font-bold text-brand-gold-deep">
                    {scorePercent}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6dfd2]">
                  <div
                    className="h-full rounded-full bg-brand-gold transition-all duration-300"
                    style={{ width: `${scorePercent}%` }}
                  />
                </div>
              </div>

              <a
                href="#partners-apply"
                className="inline-flex shrink-0 items-center gap-1.5 bg-brand-gold px-4 py-2.5 font-serif text-xs font-bold uppercase tracking-[0.13em] text-brand-ink transition-colors hover:bg-brand-gold-soft"
              >
                <span>{locale === "zh" ? "去申请" : "Apply"}</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>

          {/* RIGHT 6 COLS: Clean 4-Step Hairline Onboarding List */}
          <div className="lg:border-l lg:border-brand-line lg:pl-12 lg:col-span-6">
            <p className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
              {locale === "zh"
                ? "四步认证路径 · 零加盟费"
                : "Four-Step Path · $0 Franchise Fee"}
            </p>

            <ol className="divide-y divide-brand-line/70 border-y border-brand-line/70">
              {certification.steps.map((step) => (
                <li
                  key={step.number}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-lg font-bold text-brand-gold">
                      {step.number}
                    </span>
                    <span
                      className="text-brand-ink"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.08rem",
                        fontWeight: 700
                      }}
                    >
                      {t(step.title, locale)}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#f7f3ec] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-brand-gold-deep">
                    {t(step.timing, locale)}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
