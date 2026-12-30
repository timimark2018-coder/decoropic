import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  FOSHAN_WHATSAPP_LINK,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { breadcrumbListSchema, faqPageSchema } from "@/lib/seo/schema";
import { Reveal } from "@/components/ui";
import {
  ContainerConsolidationDeck,
  DecisionRouteMatrix,
  DiyChapterNav,
  DiyHeroStage,
  FoshanJourneyMap,
  ModularScopeBuilder,
  PartnershipBoundaryFlow,
  PitfallCompareLab,
  SmartFaqAccordion
} from "@/components/source/diy";

type Props = {
  locale: Locale;
};

export function DiySourcingPage({ locale }: Props) {
  const c = diySourcingContent;
  const whatsappHref = FOSHAN_WHATSAPP_LINK(t(c.hero.whatsappMessage, locale));

  const faqSchemaItems = c.faqs.items.map((item) => ({
    question: t(item.question, locale),
    answer: t(item.answer, locale)
  }));

  const breadcrumbs = breadcrumbListSchema([
    { name: locale === "zh" ? "首页" : "Home", path: localizePath("/", locale) },
    {
      name: locale === "zh" ? "从中国采购" : "Source from China",
      path: localizePath("/source-from-china", locale)
    },
    {
      name: locale === "zh" ? "DIY 来华采购协助" : "DIY China Sourcing Assistance",
      path: localizePath("/source-from-china/diy-sourcing-assistance", locale)
    }
  ]);

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(faqSchemaItems))
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* CHAPTER 00 — CINEMATIC ARCHITECTURAL HERO + INTERACTIVE MODE DOCK */}
      <DiyHeroStage locale={locale} />

      {/* STICKY SCROLL-SPY CHAPTER MICRO-HUD & READING PROGRESS HAIRLINE */}
      <DiyChapterNav locale={locale} />

      {/* CHAPTER 01 — INTERACTIVE BEFORE / AFTER OPTICAL COMPARISON LAB */}
      <PitfallCompareLab locale={locale} />

      {/* CHAPTER 02 — QUANTIFIED 3-ROUTE SCORECARD & 3D FLIP DELIVERABLES */}
      <DecisionRouteMatrix locale={locale} />

      {/* CHAPTER 03 — INTERACTIVE M1–M6 MODULAR SCOPE WORKBENCH */}
      <ModularScopeBuilder locale={locale} />

      {/* CHAPTER 04 — INTERACTIVE PEARL RIVER DELTA 5-DAY SOURCING MAP */}
      <FoshanJourneyMap locale={locale} />

      {/* CHAPTER 05 — INTERACTIVE 40HQ CONTAINER CUTAWAY & CATEGORY EXPLORER */}
      <ContainerConsolidationDeck locale={locale} />

      {/* CHAPTER 06 — VISUAL RESPONSIBILITY MATRIX & 4-STEP LAUNCH RAIL */}
      <PartnershipBoundaryFlow locale={locale} />

      {/* CHAPTER 07 — FILTERABLE ACCESSIBLE ACCORDION FAQ */}
      <SmartFaqAccordion locale={locale} />

      {/* RELATED NAVIGATION HUB — ARCHITECTURAL DISCOVERY CARDS */}
      <section className="border-t border-brand-gold/20 bg-[#efe7d9] py-16 lg:py-20">
        <div className="container-wide max-w-[1180px]">
          <Reveal>
            <p
              className="text-brand-gold mb-6"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              ━━ {t(c.related.eyebrow, locale)}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.related.links.map((item, idx) => (
              <Reveal key={item.href} delay={idx * 45}>
                <Link
                  href={localizePath(item.href, locale)}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-brand-pine-dark/12 bg-[#f7f3ec] p-5 transition-all hover:border-brand-gold hover:bg-white hover:shadow-[0_12px_30px_rgba(17,40,36,0.08)] sm:p-6"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#efe7d9] px-3 py-0.5 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-brand-gold-deep">
                        {t(item.tag, locale)}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-brand-pine-dark/35 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-gold"
                      />
                    </div>
                    <h3
                      className="text-brand-pine-dark transition-colors group-hover:text-brand-gold-deep"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.12rem",
                        fontWeight: 700,
                        lineHeight: 1.3
                      }}
                    >
                      {t(item.label, locale)}
                    </h3>
                    <p className="mt-2 text-[0.84rem] leading-[1.6] text-brand-pine-dark/70">
                      {t(item.description, locale)}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-gold-deep transition-colors group-hover:text-brand-pine-dark">
                    <span>{locale === "zh" ? "立即查看" : "Explore"}</span>
                    <ArrowRight size={13} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BANNER */}
      <section
        className="relative overflow-hidden py-20 lg:py-24"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(174, 146, 96, 0.16), transparent 45%), linear-gradient(135deg, var(--brand-pine-dark) 0%, #14241c 55%, var(--brand-pine-dark) 100%)"
        }}
      >
        <div className="container-wide relative z-10 max-w-[880px] text-center">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {t(c.finalCta.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2
              className="text-brand-ivory mb-5"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.85rem, 3.6vw, 2.85rem)",
                fontWeight: 700,
                lineHeight: 1.14
              }}
            >
              {t(c.finalCta.heading, locale)}
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p
              className="mx-auto mb-9 max-w-[650px] text-brand-ivory/80"
              style={{ fontSize: "1.02rem", lineHeight: 1.72 }}
            >
              {t(c.finalCta.body, locale)}
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link
                href={localizePath("/contact", locale)}
                className="inline-flex items-center gap-2 bg-brand-gold px-7 py-4 text-brand-pine-dark transition-colors hover:bg-brand-ivory"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.84rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <span>{t(c.hero.primaryCta, locale)}</span>
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-brand-ivory/35 px-7 py-4 text-brand-ivory transition-colors hover:border-brand-gold hover:bg-brand-ivory/10"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.84rem",
                  letterSpacing: "0.13em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <MessageCircle size={16} strokeWidth={1.8} />
                <span>{t(c.hero.whatsappCta, locale)}</span>
              </a>
              <Link
                href={localizePath(
                  "/estimator?utm_source=internal&utm_medium=diy_footer&utm_campaign=dual_engine",
                  locale
                )}
                className="inline-flex items-center gap-2 border border-brand-gold/55 px-7 py-4 text-brand-gold transition-colors hover:bg-brand-gold/12"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.84rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <span>
                  {locale === "zh"
                    ? "60 秒免费测算预算"
                    : "60-Sec Budget Estimator"}
                </span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
