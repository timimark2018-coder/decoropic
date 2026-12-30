"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  PackageCheck,
  Plane
} from "lucide-react";
import type { Locale } from "@/content/types";
import {
  FOSHAN_WHATSAPP_DISPLAY,
  FOSHAN_WHATSAPP_LINK,
  type ScopePresetId,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { CountUp } from "@/components/ui";

const PRESET_ICONS: Record<ScopePresetId, typeof Plane> = {
  trip: Plane,
  remote: Compass,
  export: PackageCheck
};

type Props = {
  locale: Locale;
};

export function DiyHeroStage({ locale }: Props) {
  const c = diySourcingContent;
  const [activePresetId, setActivePresetId] = useState<ScopePresetId>("trip");

  const activePreset =
    c.modules.presets.find((p) => p.id === activePresetId) ?? c.modules.presets[0];

  const whatsappHref = FOSHAN_WHATSAPP_LINK(t(c.hero.whatsappMessage, locale));

  const presetWhatsappHref = FOSHAN_WHATSAPP_LINK(
    locale === "zh"
      ? `您好 Decoropic 佛山团队，我对【${activePreset.title.zh}】（推荐模块：${activePreset.modules.join(", ")}）很感兴趣，想发项目平面图免费评估。`
      : `Hi Decoropic Foshan team, I am interested in "${activePreset.title.en}" (${activePreset.modules.join(", ")}) and would like a free pre-trip project review.`
  );

  return (
    <section
      id="diy-hero"
      className="relative isolate w-full overflow-hidden bg-[#0e1e1b] text-brand-ivory"
    >
      {/* Full-bleed panoramic interior photograph with subtle editorial zoom */}
      <div className="absolute inset-0 editorial-hero-zoom" aria-hidden>
        <Image
          src={c.hero.heroImage}
          alt={t(c.hero.heroImageAlt, locale)}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1815]/95 via-[#0e1e1b]/82 to-[#0e1e1b]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1916] via-transparent to-[#0b1916]/45" />
      </div>

      {/* Architectural corner ornament */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-6 h-14 w-14 border-t border-r border-brand-gold/55 sm:right-10 sm:top-10"
      />

      <div className="container-wide relative z-10 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Editorial Headline + Direct Action Dock */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-12 shrink-0 bg-brand-gold" />
              <p
                className="text-brand-gold"
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  fontWeight: 700
                }}
              >
                {t(c.hero.eyebrow, locale)}
              </p>
            </div>

            <h1
              className="text-brand-ivory mb-5"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2.15rem, 4.5vw, 3.95rem)",
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.025em"
              }}
            >
              {t(c.hero.h1, locale)}
            </h1>

            <p className="mb-7 max-w-[640px] text-[0.98rem] leading-[1.72] text-brand-ivory/82 sm:text-[1.08rem]">
              {t(c.hero.subtitle, locale)}
            </p>

            {/* Primary Action Cluster */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={localizePath("/contact", locale)}
                className="inline-flex items-center gap-2 bg-brand-gold px-6 py-3.5 text-brand-pine-dark transition-colors hover:bg-brand-ivory"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "0.82rem",
                  letterSpacing: "0.14em",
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
                className="inline-flex items-center gap-2 border border-brand-ivory/35 bg-[#0b1916]/45 px-5 py-3.5 text-brand-ivory backdrop-blur-md transition-colors hover:border-brand-gold hover:text-brand-gold"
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

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-brand-ivory/65">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-brand-gold" />
                {locale === "zh"
                  ? `佛山顺德总部 WhatsApp：${FOSHAN_WHATSAPP_DISPLAY} · 24h 免费反馈`
                  : `Foshan HQ WhatsApp: ${FOSHAN_WHATSAPP_DISPLAY} · Free reply in 24h`}
              </span>
              <Link
                href={localizePath(
                  "/estimator?utm_source=internal&utm_medium=diy_hero&utm_campaign=dual_engine",
                  locale
                )}
                className="inline-flex items-center gap-1 font-semibold text-brand-gold underline decoration-brand-gold/50 underline-offset-4 transition-colors hover:text-brand-ivory"
              >
                <span>
                  {locale === "zh"
                    ? "出发前 60 秒免费测算预算与柜数"
                    : "Run 60-Second Budget & Container Estimator"}
                </span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* RIGHT: Interactive Glassmorphic Sourcing Mode Selector Dock */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-brand-gold/35 bg-[#112824]/82 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-brand-ivory/15 pb-3">
                <span className="inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-brand-gold">
                  <Layers size={14} />
                  {locale === "zh" ? "快速定位您的采购方式" : "Quick-Match Your Sourcing Mode"}
                </span>
                <span className="rounded-full bg-brand-gold/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-brand-gold">
                  M1–M6
                </span>
              </div>

              {/* 3 Interactive Mode Pills */}
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#0a1815]/70 p-1">
                {c.modules.presets.map((preset) => {
                  const Icon = PRESET_ICONS[preset.id];
                  const isActive = preset.id === activePresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActivePresetId(preset.id)}
                      className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-center transition-all ${
                        isActive
                          ? "bg-brand-gold text-brand-pine-dark shadow-sm"
                          : "text-brand-ivory/75 hover:bg-white/5 hover:text-brand-ivory"
                      }`}
                    >
                      <Icon size={16} strokeWidth={2} />
                      <span className="text-[0.68rem] font-bold leading-tight">
                        {preset.id === "trip"
                          ? locale === "zh"
                            ? "5天看厂"
                            : "5-Day Trip"
                          : preset.id === "remote"
                            ? locale === "zh"
                              ? "远程寄样"
                              : "Remote Box"
                            : locale === "zh"
                              ? "验货拼柜"
                              : "QC & Ship"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Preview Body */}
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    className="text-brand-ivory"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      lineHeight: 1.25
                    }}
                  >
                    {t(activePreset.title, locale)}
                  </h2>
                  <span className="text-[0.7rem] font-semibold tracking-wider text-brand-gold">
                    {t(activePreset.duration, locale)}
                  </span>
                </div>

                <p className="mt-2 text-[0.84rem] leading-[1.6] text-brand-ivory/80">
                  {t(activePreset.summary, locale)}
                </p>

                {/* Recommended Module Chips */}
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brand-ivory/55">
                    {locale === "zh" ? "推荐模块：" : "Modules:"}
                  </span>
                  {activePreset.modules.map((code) => (
                    <span
                      key={code}
                      className="rounded border border-brand-gold/45 bg-brand-gold/15 px-2 py-0.5 font-serif text-xs font-bold text-brand-gold"
                    >
                      {code}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-brand-ivory/15 pt-3.5">
                  <a
                    href="#diy-modules"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("diy:select-preset", {
                          detail: activePresetId
                        })
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold transition-colors hover:text-brand-ivory"
                  >
                    <span>
                      {locale === "zh" ? "自由微调 M1–M6 组合" : "Customize M1–M6 Modules"}
                    </span>
                    <ArrowRight size={13} />
                  </a>
                  <a
                    href={presetWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-ivory/12 px-3.5 py-1.5 text-[0.72rem] font-semibold text-brand-ivory transition-colors hover:bg-brand-gold hover:text-brand-pine-dark"
                  >
                    <MessageCircle size={13} />
                    <span>{locale === "zh" ? "咨询此模式" : "Ask This Track"}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural KPI Telemetry Bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-brand-ivory/18 pt-6 sm:grid-cols-4 lg:gap-8">
          {c.hero.kpis.map((stat) => (
            <div key={stat.label.en} className="flex items-baseline gap-2.5">
              <span
                className="text-brand-gold leading-none"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.45rem, 2.3vw, 2rem)",
                  fontWeight: 800
                }}
              >
                <CountUp to={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-[0.75rem] leading-snug text-brand-ivory/78">
                {t(stat.label, locale)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
