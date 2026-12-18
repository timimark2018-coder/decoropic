import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  FOSHAN_WHATSAPP_LINK,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { breadcrumbListSchema, faqPageSchema } from "@/lib/seo/schema";
import { HandDrawnLine, Reveal } from "@/components/ui";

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faqSchemaItems)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* HERO — Editorial Magazine Split (instant paint for LCP & mobile) */}
      <section className="relative overflow-hidden bg-[#efe7d9] pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
        />
        <div className="container-wide max-w-[1180px]">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px max-w-[72px] flex-1 bg-brand-gold/70" />
            <p
              className="text-brand-gold"
              style={{
                fontSize: "0.78rem",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {t(c.hero.eyebrow, locale)}
            </p>
            <div className="h-px flex-1 bg-brand-gold/40" />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1
                className="text-brand-pine-dark mb-6"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2.15rem, 4.6vw, 4.05rem)",
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em"
                }}
              >
                {t(c.hero.h1, locale)}
              </h1>

              <div className="mb-7 max-w-[200px]">
                <HandDrawnLine variant="wave" height={20} color="var(--brand-gold)" strokeWidth={1.3} />
              </div>

              <p
                className="text-brand-pine-dark/80 mb-8 max-w-[650px]"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.04rem, 1.5vw, 1.28rem)",
                  lineHeight: 1.6
                }}
              >
                {t(c.hero.subtitle, locale)}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={localizePath("/contact", locale)}
                  className="inline-flex items-center gap-2 bg-brand-gold px-6 py-4 text-brand-pine-dark transition-colors hover:bg-brand-gold/90"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "0.82rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fontWeight: 700
                  }}
                >
                  <span>{t(c.hero.primaryCta, locale)}</span>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-brand-pine-dark/30 px-6 py-4 text-brand-pine-dark transition-colors hover:border-brand-pine-dark hover:bg-brand-pine-dark/5"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "0.82rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontWeight: 700
                  }}
                >
                  <MessageCircle size={16} strokeWidth={1.8} />
                  <span>{t(c.hero.whatsappCta, locale)}</span>
                </a>
              </div>
              <p className="mt-3.5 text-xs tracking-wide text-brand-pine-dark/60">
                {locale === "zh"
                  ? "佛山顺德总部直连 WhatsApp：+86 133 9224 7649 · 24 小时内免费反馈"
                  : "Direct Foshan HQ WhatsApp: +86 133 9224 7649 · Free reply within 24 hours"}
              </p>

              {/* Dual-Engine Cross-Link: DIY Sourcing → 60-Second Budget Estimator */}
              <div className="mt-5">
                <Link
                  href={localizePath("/estimator?utm_source=internal&utm_medium=diy_hero&utm_campaign=dual_engine", locale)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-pine-dark/85 underline decoration-brand-gold/70 underline-offset-4 transition-colors hover:text-brand-gold"
                >
                  <span>
                    {locale === "zh"
                      ? "出发前还不确定带多少预算或需要几个柜？1 分钟免费测算 FOB 货值与柜数"
                      : "Not sure what China budget or container count to plan before flying? Run our 60-second Budget Estimator"}
                  </span>
                  <ArrowRight size={15} strokeWidth={1.8} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-brand-gold/30 bg-brand-pine-dark/10 shadow-[0_20px_50px_rgba(17,40,36,0.12)]">
                  <Image
                    src={c.hero.heroImage}
                    alt={t(c.hero.heroImageAlt, locale)}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption
                  className="mt-3.5 flex items-start gap-2.5 text-brand-pine-dark/70"
                  style={{ fontSize: "0.875rem", lineHeight: 1.55 }}
                >
                  <MapPin size={15} className="mt-0.5 shrink-0 text-brand-gold" />
                  <span>{t(c.hero.heroCaption, locale)}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* GEO KEY TAKEAWAYS */}
      <section className="bg-[#f7f3ec] pt-14 pb-4">
        <div className="container-wide max-w-[1040px]">
          <Reveal>
            <div className="rounded-lg border-l-4 border-brand-gold bg-white p-6 shadow-sm sm:p-9">
              <p
                className="text-brand-gold mb-4"
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase"
                }}
              >
                {t(c.keyTakeaways.heading, locale)}
              </p>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {c.keyTakeaways.items[locale].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-[0.96rem] leading-[1.7] text-brand-pine-dark/85"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.65em] h-[6px] w-[6px] shrink-0 rounded-full bg-brand-gold"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHAPTER 01 — FOUR REAL PITFALLS (BEFORE / AFTER EDITORIAL CONTRAST) */}
      <section className="bg-[#f7f3ec] py-20 lg:py-28">
        <div className="container-wide max-w-[1160px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase"
              }}
            >
              ━━ {t(c.pitfalls.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-pine-dark mb-6 max-w-[820px]"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.875rem, 3.6vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.12
              }}
            >
              {t(c.pitfalls.title, locale)}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p
              className="text-brand-pine-dark/75 mb-14 max-w-[780px]"
              style={{ fontSize: "1.03rem", lineHeight: 1.75 }}
            >
              {t(c.pitfalls.intro, locale)}
            </p>
          </Reveal>

          <div className="space-y-12 lg:space-y-16">
            {c.pitfalls.items.map((item, index) => (
              <Reveal key={item.id} delay={index * 90}>
                <article className="rounded-xl border border-brand-pine-dark/10 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                  <div className="mb-7 flex flex-col gap-3 border-b border-brand-pine-dark/10 pb-6 md:flex-row md:items-baseline md:justify-between">
                    <div className="flex items-baseline gap-4">
                      <span
                        className="text-brand-gold"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "clamp(1.75rem, 2.5vw, 2.25rem)",
                          fontWeight: 700,
                          lineHeight: 1
                        }}
                      >
                        {item.numeral}
                      </span>
                      <h3
                        className="text-brand-pine-dark"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "clamp(1.35rem, 2.1vw, 1.75rem)",
                          fontWeight: 700,
                          lineHeight: 1.2
                        }}
                      >
                        {t(item.title, locale)}
                      </h3>
                    </div>
                    <p
                      className="text-brand-pine-dark/70 max-w-[520px]"
                      style={{ fontSize: "0.9375rem", lineHeight: 1.6 }}
                    >
                      {t(item.subtitle, locale)}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                    {/* BEFORE / WITHOUT */}
                    <figure className="flex flex-col">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-brand-pine-dark/10">
                        <Image
                          src={item.badImage}
                          alt={t(item.badAlt, locale)}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <span
                          className="absolute left-3 top-3 rounded bg-brand-pine-dark/90 px-3 py-1.5 text-brand-ivory"
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            letterSpacing: "0.18em",
                            textTransform: "uppercase"
                          }}
                        >
                          {t(item.badLabel, locale)}
                        </span>
                      </div>
                      <figcaption
                        className="mt-3.5 border-l-2 border-brand-pine-dark/25 pl-4 text-brand-pine-dark/75"
                        style={{ fontSize: "0.92rem", lineHeight: 1.6 }}
                      >
                        {t(item.badDetail, locale)}
                      </figcaption>
                    </figure>

                    {/* AFTER / WITH DECOROPIC */}
                    <figure className="flex flex-col">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-brand-pine-dark/10">
                        <Image
                          src={item.goodImage}
                          alt={t(item.goodAlt, locale)}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <span
                          className="absolute left-3 top-3 rounded bg-brand-gold px-3 py-1.5 text-brand-pine-dark"
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            letterSpacing: "0.18em",
                            textTransform: "uppercase"
                          }}
                        >
                          {t(item.goodLabel, locale)}
                        </span>
                      </div>
                      <figcaption
                        className="mt-3.5 border-l-2 border-brand-gold pl-4 text-brand-pine-dark"
                        style={{ fontSize: "0.92rem", lineHeight: 1.6, fontWeight: 500 }}
                      >
                        {t(item.goodDetail, locale)}
                      </figcaption>
                    </figure>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 02 — MODULAR SERVICE SYSTEM (M1–M6) */}
      <section className="bg-[#efe7d9] py-20 lg:py-28">
        <div className="container-wide max-w-[1160px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase"
              }}
            >
              ━━ {t(c.modules.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-pine-dark mb-6 max-w-[820px]"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.875rem, 3.6vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.12
              }}
            >
              {t(c.modules.title, locale)}
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p
              className="text-brand-pine-dark/75 mb-14 max-w-[780px]"
              style={{ fontSize: "1.03rem", lineHeight: 1.75 }}
            >
              {t(c.modules.intro, locale)}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {c.modules.items.map((mod, idx) => (
              <Reveal key={mod.code} delay={idx * 70}>
                <div className="flex h-full flex-col rounded-xl border border-brand-pine-dark/10 bg-[#f7f3ec] p-7 sm:p-8">
                  <div className="mb-4 flex items-center gap-3.5">
                    <span
                      className="inline-flex h-10 w-12 shrink-0 items-center justify-center rounded bg-brand-pine-dark text-brand-gold"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em"
                      }}
                    >
                      {mod.code}
                    </span>
                    <h3
                      className="text-brand-pine-dark"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)",
                        fontWeight: 700,
                        lineHeight: 1.25
                      }}
                    >
                      {t(mod.title, locale)}
                    </h3>
                  </div>

                  <p
                    className="text-brand-pine-dark/80 mb-5"
                    style={{ fontSize: "0.96rem", lineHeight: 1.65 }}
                  >
                    {t(mod.summary, locale)}
                  </p>

                  <ul className="mb-6 space-y-2.5">
                    {mod.deliverables[locale].map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-[0.92rem] leading-[1.6] text-brand-pine-dark/85"
                      >
                        <Check size={16} className="mt-1 shrink-0 text-brand-gold" strokeWidth={2.2} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {mod.image && mod.imageAlt && (
                    <figure className="mt-auto pt-2">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-brand-pine-dark/10">
                        <Image
                          src={mod.image}
                          alt={t(mod.imageAlt, locale)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover"
                        />
                      </div>
                      {mod.imageCaption && (
                        <figcaption
                          className="mt-2.5 text-brand-pine-dark/65"
                          style={{ fontSize: "0.84rem", lineHeight: 1.5 }}
                        >
                          {t(mod.imageCaption, locale)}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Transparent Fee Philosophy Strip */}
          <Reveal delay={200}>
            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-brand-gold/40 bg-brand-pine-dark p-7 text-brand-ivory sm:p-9 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4 max-w-[740px]">
                <ShieldCheck size={28} className="mt-0.5 shrink-0 text-brand-gold" strokeWidth={1.6} />
                <div>
                  <p
                    className="text-brand-gold mb-2"
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.24em",
                      textTransform: "uppercase"
                    }}
                  >
                    {locale === "zh" ? "透明合理的收费原则" : "Modest, Scope-Based Service Fees"}
                  </p>
                  <p className="text-brand-ivory/85 text-[0.98rem] leading-[1.7]">
                    {locale === "zh"
                      ? "我们不设隐性绑定，也不要求全包。发送平面图或到佛山总部面谈后，我们会根据您选定的具体模块与工作量，书面确认一份清晰、合理的专业服务费方案。"
                      : "No rigid packages and no surprise commitments. Once we review your floor plans—online or in person at our Foshan office—we confirm a clear, modest service fee in writing matched strictly to the modules you choose."}
                  </p>
                </div>
              </div>
              <Link
                href={localizePath("/contact", locale)}
                className="inline-flex shrink-0 items-center gap-2 bg-brand-gold px-6 py-3.5 text-brand-pine-dark transition-colors hover:bg-brand-gold/90"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.82rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <span>{t(c.hero.primaryCta, locale)}</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHAPTER 03 — THREE ENGAGEMENT TRACKS */}
      <section className="bg-[#f7f3ec] py-20 lg:py-28">
        <div className="container-wide max-w-[1160px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase"
              }}
            >
              ━━ {t(c.tracks.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-pine-dark mb-14 max-w-[820px]"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.875rem, 3.6vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.12
              }}
            >
              {t(c.tracks.title, locale)}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {c.tracks.items.map((track, idx) => (
              <Reveal key={track.numeral} delay={idx * 100}>
                <div className="flex h-full flex-col rounded-xl border border-brand-pine-dark/10 bg-white p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className="text-brand-gold"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "2.5rem",
                        fontWeight: 700,
                        lineHeight: 1
                      }}
                    >
                      {track.numeral}
                    </span>
                    <span
                      className="rounded-full border border-brand-gold/40 bg-[#f7f3ec] px-3 py-1 text-brand-pine-dark"
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase"
                      }}
                    >
                      {t(track.badge, locale)}
                    </span>
                  </div>
                  <h3
                    className="text-brand-pine-dark mb-3"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      lineHeight: 1.25
                    }}
                  >
                    {t(track.title, locale)}
                  </h3>
                  <p
                    className="text-brand-gold mb-4"
                    style={{ fontSize: "0.875rem", lineHeight: 1.55, fontWeight: 600 }}
                  >
                    {t(track.forWhom, locale)}
                  </p>
                  <p
                    className="text-brand-pine-dark/80 mt-auto"
                    style={{ fontSize: "0.95rem", lineHeight: 1.7 }}
                  >
                    {t(track.body, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 04 — CATEGORIES CONSOLIDATED */}
      <section className="bg-[#efe7d9] py-20 lg:py-24">
        <div className="container-wide max-w-[1100px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase"
              }}
            >
              ━━ {t(c.categories.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-pine-dark mb-12 max-w-[780px]"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.75rem, 3.3vw, 2.65rem)",
                fontWeight: 700,
                lineHeight: 1.15
              }}
            >
              {t(c.categories.title, locale)}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.categories.items.map((cat, idx) => (
              <Reveal key={idx} delay={idx * 50}>
                <div className="h-full border-l-2 border-brand-gold bg-[#f7f3ec] px-5 py-4 text-brand-pine-dark">
                  <p style={{ fontSize: "0.95rem", lineHeight: 1.55, fontWeight: 600 }}>
                    {t(cat, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MANDATORY HONEST SERVICE BOUNDARY */}
      <section className="bg-brand-pine-dark py-16 lg:py-20">
        <div className="container-wide max-w-[940px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.74rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {t(c.boundary.eyebrow, locale)}
            </p>
            <p
              className="text-brand-ivory"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.1rem, 1.7vw, 1.4rem)",
                lineHeight: 1.65,
                fontWeight: 400
              }}
            >
              {t(c.boundary.body, locale)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* CHAPTER 05 — FOUR-STEP OFFICE-FIRST WORKFLOW */}
      <section className="bg-[#f7f3ec] py-20 lg:py-28">
        <div className="container-wide max-w-[960px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase"
              }}
            >
              ━━ {t(c.workflow.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-pine-dark mb-14 max-w-[780px]"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.875rem, 3.6vw, 2.85rem)",
                fontWeight: 700,
                lineHeight: 1.15
              }}
            >
              {t(c.workflow.title, locale)}
            </h2>
          </Reveal>

          <ol className="space-y-9">
            {c.workflow.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 90}>
                <li className="flex items-start gap-6 border-b border-brand-pine-dark/10 pb-8 last:border-b-0">
                  <span
                    className="flex-none text-brand-gold"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "2.1rem",
                      fontWeight: 800,
                      lineHeight: 1
                    }}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3
                      className="text-brand-pine-dark mb-2"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        lineHeight: 1.25
                      }}
                    >
                      {t(step.title, locale)}
                    </h3>
                    <p
                      className="text-brand-pine-dark/80 max-w-[700px]"
                      style={{ fontSize: "0.98rem", lineHeight: 1.75 }}
                    >
                      {t(step.body, locale)}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CHAPTER 06 — FAQ */}
      <section className="bg-[#efe7d9] py-20 lg:py-28">
        <div className="container-wide max-w-[880px]">
          <Reveal>
            <p
              className="text-brand-gold mb-4"
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase"
              }}
            >
              ━━ {t(c.faqs.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-pine-dark mb-12"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
                fontWeight: 700,
                lineHeight: 1.12
              }}
            >
              {t(c.faqs.title, locale)}
            </h2>
          </Reveal>

          <div className="space-y-9">
            {c.faqs.items.map((faq, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div className="border-b border-brand-pine-dark/12 pb-8 last:border-b-0">
                  <h3
                    className="text-brand-pine-dark mb-3.5"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "clamp(1.125rem, 1.55vw, 1.28rem)",
                      fontWeight: 700,
                      lineHeight: 1.35
                    }}
                  >
                    {t(faq.question, locale)}
                  </h3>
                  <p
                    className="text-brand-pine-dark/80"
                    style={{ fontSize: "0.99rem", lineHeight: 1.75 }}
                  >
                    {t(faq.answer, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED CLUSTER LINKS */}
      <section className="border-t border-brand-gold/15 bg-[#f7f3ec] py-12">
        <div className="container-wide max-w-[1060px]">
          <p
            className="text-brand-gold mb-5"
            style={{
              fontSize: "0.74rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontWeight: 700
            }}
          >
            {t(c.related.eyebrow, locale)}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {c.related.links.map((item) => (
              <Link
                key={item.href}
                href={localizePath(item.href, locale)}
                className="text-brand-pine-dark transition-colors hover:text-brand-gold"
                style={{ fontFamily: "var(--serif)", fontSize: "1.0625rem", fontWeight: 600 }}
              >
                {t(item.label, locale)} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BANNER */}
      <section
        className="relative"
        style={{
          background:
            "linear-gradient(135deg, var(--brand-pine-dark) 0%, #14241c 50%, var(--brand-pine-dark) 100%)",
          paddingTop: "88px",
          paddingBottom: "88px"
        }}
      >
        <div className="container-wide max-w-[860px] text-center">
          <Reveal>
            <p
              className="text-brand-gold mb-5"
              style={{
                fontSize: "0.76rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {t(c.finalCta.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="text-brand-ivory mb-6"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.9rem, 3.8vw, 2.9rem)",
                fontWeight: 700,
                lineHeight: 1.15
              }}
            >
              {t(c.finalCta.heading, locale)}
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p
              className="mx-auto mb-10 max-w-[640px] text-brand-ivory/80"
              style={{ fontSize: "1.05rem", lineHeight: 1.7 }}
            >
              {t(c.finalCta.body, locale)}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href={localizePath("/contact", locale)}
                className="inline-flex items-center gap-2 bg-brand-gold px-7 py-4 text-brand-pine-dark transition-colors hover:bg-brand-gold/90"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <span>{t(c.hero.primaryCta, locale)}</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-brand-ivory/35 px-7 py-4 text-brand-ivory transition-colors hover:bg-brand-ivory/10"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.85rem",
                  letterSpacing: "0.13em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <MessageCircle size={16} strokeWidth={1.8} />
                <span>{t(c.hero.whatsappCta, locale)}</span>
              </a>
              <Link
                href={localizePath("/estimator?utm_source=internal&utm_medium=diy_footer&utm_campaign=dual_engine", locale)}
                className="inline-flex items-center gap-2 border border-brand-gold/55 px-7 py-4 text-brand-gold transition-colors hover:bg-brand-gold/10"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.85rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                <span>{locale === "zh" ? "1 分钟免费测算项目预算" : "60-Sec Budget Estimator"}</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
