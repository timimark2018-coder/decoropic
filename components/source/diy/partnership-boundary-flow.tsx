import { Check, Globe2, MapPin, ShieldCheck } from "lucide-react";
import type { Locale } from "@/content/types";
import { diySourcingContent } from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function PartnershipBoundaryFlow({ locale }: Props) {
  const { boundary, workflow } = diySourcingContent;

  return (
    <section
      id="diy-boundary"
      className="relative scroll-mt-36 bg-[#efe7d9] py-20 lg:py-24"
    >
      <div className="container-wide max-w-[1180px]">
        {/* Header */}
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
            ━━ {t(boundary.eyebrow, locale)}
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h2
            className="text-brand-pine-dark mb-10 max-w-[780px]"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(1.85rem, 3.4vw, 2.85rem)",
              fontWeight: 700,
              lineHeight: 1.12
            }}
          >
            {t(boundary.title, locale)}
          </h2>
        </Reveal>

        {/* Visual 2-Column Responsibility Split Matrix */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT 7 COLS: 100% Owned by Decoropic China HQ */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col rounded-2xl border border-brand-gold/45 bg-brand-pine-dark p-6 text-brand-ivory shadow-[0_18px_42px_rgba(17,40,36,0.16)] sm:p-8">
              <div className="mb-5 flex items-center gap-3 border-b border-brand-gold/25 pb-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold/18 text-brand-gold">
                  <ShieldCheck size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <span className="block text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold">
                    {locale === "zh" ? "中国侧全链路履约" : "China-Side Accountability"}
                  </span>
                  <h3
                    className="text-brand-ivory"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "1.28rem",
                      fontWeight: 700
                    }}
                  >
                    {t(boundary.chinaOwnedTitle, locale)}
                  </h3>
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {boundary.chinaOwnedItems[locale].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-[#16322d] p-3.5 text-[0.86rem] leading-[1.58] text-brand-ivory/90"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-brand-gold"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* RIGHT 5 COLS: Overseas Local Team + Ghana 20-Year Turnkey Exception */}
          <Reveal delay={110} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-brand-pine-dark/12 bg-[#f7f3ec] p-6 sm:p-8">
              <div>
                <div className="mb-5 flex items-center gap-3 border-b border-brand-pine-dark/12 pb-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#efe7d9] text-brand-pine-dark">
                    <Globe2 size={20} strokeWidth={1.8} />
                  </span>
                  <div>
                    <span className="block text-[0.68rem] font-bold uppercase tracking-[0.2em] text-brand-gold-deep">
                      {locale === "zh" ? "目的国本地侧" : "Destination-Side Scope"}
                    </span>
                    <h3
                      className="text-brand-pine-dark"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.24rem",
                        fontWeight: 700
                      }}
                    >
                      {t(boundary.overseasOwnedTitle, locale)}
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3">
                  {boundary.overseasOwnedItems[locale].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[0.88rem] leading-[1.6] text-brand-pine-dark/80"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ghana 20-Year Turnkey Highlight Box */}
              <div className="mt-6 rounded-xl border border-brand-gold/45 bg-white p-4">
                <p className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-gold-deep">
                  <MapPin size={13} />
                  {t(boundary.ghanaCallout.badge, locale)}
                </p>
                <p className="text-[0.83rem] leading-[1.6] text-brand-pine-dark/85">
                  {t(boundary.ghanaCallout.body, locale)}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4-Step Horizontal Office-First Launch Rail */}
        <div className="mt-12 rounded-2xl border border-brand-pine-dark/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3
              className="text-brand-pine-dark"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.25rem, 2.2vw, 1.65rem)",
                fontWeight: 700
              }}
            >
              {locale === "zh"
                ? "合作启动四步法：先看图纸或顺德总部喝茶面谈，合拍再签约"
                : "Four-Step Launch Rail: Start Over Floor Plans or Tea at Our Foshan Office"}
            </h3>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-brand-gold-deep">
              01 → 04
            </span>
          </div>

          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Connecting desktop gold hairline */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-6 right-6 top-5 hidden h-px bg-brand-gold/35 lg:block"
            />
            {workflow.steps.map((step) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="mb-3.5 flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold bg-brand-pine-dark font-serif text-sm font-bold text-brand-gold">
                    {step.number}
                  </span>
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-gold-deep">
                    {t(step.timing, locale)}
                  </span>
                </div>
                <h4
                  className="text-brand-pine-dark mb-1.5"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.08rem",
                    fontWeight: 700,
                    lineHeight: 1.28
                  }}
                >
                  {t(step.title, locale)}
                </h4>
                <p className="text-[0.85rem] leading-[1.62] text-brand-pine-dark/75">
                  {t(step.body, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
