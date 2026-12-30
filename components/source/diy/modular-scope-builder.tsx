"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Lightbulb,
  MessageCircle,
  PackageCheck,
  Plane,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import type { Locale } from "@/content/types";
import {
  FOSHAN_WHATSAPP_LINK,
  type ModuleCode,
  type ScopePresetId,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { Reveal } from "@/components/ui";

const PRESET_ICONS: Record<ScopePresetId, typeof Plane> = {
  trip: Plane,
  remote: Compass,
  export: PackageCheck
};

type Props = {
  locale: Locale;
};

export function ModularScopeBuilder({ locale }: Props) {
  const { modules, hero } = diySourcingContent;
  const [activePreset, setActivePreset] = useState<ScopePresetId | "custom">("trip");
  const [selectedModules, setSelectedModules] = useState<ModuleCode[]>([
    "M1",
    "M2",
    "M3",
    "M4",
    "M5",
    "M6"
  ]);
  const [focusedCode, setFocusedCode] = useState<ModuleCode>("M1");

  const focusedModule =
    modules.items.find((m) => m.code === focusedCode) ?? modules.items[0];

  const applyPreset = useCallback(
    (presetId: ScopePresetId) => {
      const preset = modules.presets.find((p) => p.id === presetId);
      if (!preset) return;
      setActivePreset(presetId);
      setSelectedModules([...preset.modules]);
      setFocusedCode(preset.modules[0]);
    },
    [modules.presets]
  );

  useEffect(() => {
    const onSelectPreset = (event: Event) => {
      const detail = (event as CustomEvent<ScopePresetId>).detail;
      if (detail === "trip" || detail === "remote" || detail === "export") {
        applyPreset(detail);
      }
    };
    window.addEventListener("diy:select-preset", onSelectPreset);
    return () =>
      window.removeEventListener("diy:select-preset", onSelectPreset);
  }, [applyPreset]);

  const toggleModule = (code: ModuleCode) => {
    setActivePreset("custom");
    setFocusedCode(code);
    setSelectedModules((prev) => {
      if (prev.includes(code)) {
        return prev.length > 1 ? prev.filter((c) => c !== code) : prev;
      }
      const order: ModuleCode[] = ["M1", "M2", "M3", "M4", "M5", "M6"];
      return [...prev, code].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    });
  };

  const dynamicWhatsappHref = FOSHAN_WHATSAPP_LINK(
    locale === "zh"
      ? `您好 Decoropic 佛山团队，我在网站勾选了以下中国采购协作模块：${selectedModules.join(" + ")}，想发项目平面图免费评估服务范围与合理费用。`
      : `Hi Decoropic Foshan team, I selected these China sourcing modules on your site: ${selectedModules.join(" + ")}. I'd like to share my floor plans for a free scope review.`
  );

  return (
    <section
      id="diy-modules"
      className="relative scroll-mt-36 bg-[#f7f3ec] py-20 lg:py-24"
    >
      <div className="container-wide max-w-[1180px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[740px]">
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
                ━━ {t(modules.eyebrow, locale)}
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
                {t(modules.title, locale)}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <p className="max-w-[420px] text-sm leading-[1.7] text-brand-pine-dark/75">
              {t(modules.intro, locale)}
            </p>
          </Reveal>
        </div>

        {/* 3 Smart Engagement Track Presets */}
        <div className="mt-9 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {modules.presets.map((preset) => {
            const Icon = PRESET_ICONS[preset.id];
            const isSelected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`group flex flex-col rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-brand-gold bg-brand-pine-dark text-brand-ivory shadow-[0_14px_34px_rgba(17,40,36,0.16)]"
                    : "border-brand-pine-dark/12 bg-white text-brand-pine-dark hover:border-brand-gold/65"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] ${
                      isSelected
                        ? "bg-brand-gold text-brand-pine-dark"
                        : "bg-[#f7f3ec] text-brand-pine-dark/75"
                    }`}
                  >
                    <Icon size={13} />
                    {t(preset.badge, locale)}
                  </span>
                  <span
                    className={`text-[0.7rem] font-semibold ${
                      isSelected ? "text-brand-gold" : "text-brand-pine-dark/55"
                    }`}
                  >
                    {t(preset.duration, locale)}
                  </span>
                </div>

                <h3
                  className={
                    isSelected ? "text-brand-ivory" : "text-brand-pine-dark"
                  }
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.18rem",
                    fontWeight: 700,
                    lineHeight: 1.25
                  }}
                >
                  {t(preset.title, locale)}
                </h3>

                <p
                  className={`mt-1.5 text-[0.82rem] leading-[1.55] ${
                    isSelected ? "text-brand-ivory/80" : "text-brand-pine-dark/70"
                  }`}
                >
                  {t(preset.forWhom, locale)}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5 pt-1">
                  {preset.modules.map((code) => (
                    <span
                      key={code}
                      className={`rounded px-2 py-0.5 font-serif text-[0.72rem] font-bold ${
                        isSelected
                          ? "bg-brand-gold/20 text-brand-gold"
                          : "bg-[#efe7d9] text-brand-pine-dark"
                      }`}
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Workbench: Left M1–M6 Selector | Right HD Visual Cinema Stage */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT 5 COLS: Toggleable M1–M6 List */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {modules.items.map((mod) => {
              const isChecked = selectedModules.includes(mod.code);
              const isFocused = focusedCode === mod.code;
              return (
                <div
                  key={mod.code}
                  onMouseEnter={() => setFocusedCode(mod.code)}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 transition-all ${
                    isFocused
                      ? "border-brand-gold bg-white shadow-[0_10px_28px_rgba(17,40,36,0.08)]"
                      : "border-brand-pine-dark/10 bg-white/70 hover:border-brand-gold/45 hover:bg-white"
                  }`}
                >
                  {/* Checkbox Toggle */}
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={`${locale === "zh" ? "选择模块" : "Toggle module"} ${mod.code}`}
                    onClick={() => toggleModule(mod.code)}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isChecked
                        ? "border-brand-gold bg-brand-pine-dark text-brand-gold"
                        : "border-brand-pine-dark/25 bg-[#f7f3ec] text-transparent hover:border-brand-gold"
                    }`}
                  >
                    <Check size={15} strokeWidth={2.6} />
                  </button>

                  {/* Click to Preview */}
                  <button
                    type="button"
                    onClick={() => setFocusedCode(mod.code)}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-sm font-bold text-brand-gold">
                          {mod.code}
                        </span>
                        <span className="truncate text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brand-pine-dark/50">
                          {t(mod.phase, locale)}
                        </span>
                      </div>
                      <p
                        className="truncate text-brand-pine-dark"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "1.02rem",
                          fontWeight: 700
                        }}
                      >
                        {t(mod.title, locale)}
                      </p>
                    </div>
                    <ArrowRight
                      size={15}
                      className={`shrink-0 transition-transform ${
                        isFocused
                          ? "translate-x-0.5 text-brand-gold"
                          : "text-brand-pine-dark/25"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* RIGHT 7 COLS: Synchronized HD Visual Showcase + Deliverables Dossier */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-gold/35 bg-white shadow-[0_18px_46px_rgba(17,40,36,0.09)] lg:col-span-7">
            {/* Crossfading 16:9 Real Foshan Photography Stage */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-pine-dark">
              {modules.items.map((mod) => (
                <Image
                  key={mod.code}
                  src={mod.image}
                  alt={t(mod.imageAlt, locale)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className={`object-cover transition-opacity duration-500 ${
                    mod.code === focusedCode
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1916]/85 via-transparent to-transparent" />

              {/* Overlay Badge & Caption */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 sm:inset-x-6">
                <div>
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="rounded bg-brand-gold px-2.5 py-0.5 font-serif text-xs font-bold text-brand-pine-dark">
                      {focusedModule.code}
                    </span>
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-brand-ivory/90">
                      {t(focusedModule.phase, locale)}
                    </span>
                  </div>
                  <p className="text-xs leading-snug text-brand-ivory/85 sm:text-sm">
                    {t(focusedModule.imageCaption, locale)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleModule(focusedModule.code)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] transition-colors ${
                    selectedModules.includes(focusedModule.code)
                      ? "bg-brand-gold text-brand-pine-dark"
                      : "border border-brand-ivory/50 bg-[#0b1916]/65 text-brand-ivory hover:border-brand-gold"
                  }`}
                >
                  {selectedModules.includes(focusedModule.code)
                    ? locale === "zh"
                      ? "已加入清单 ✓"
                      : "In Your Brief ✓"
                    : locale === "zh"
                      ? "+ 加入清单"
                      : "+ Add to Brief"}
                </button>
              </div>
            </div>

            {/* Deliverables & Insider Insight */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <h3
                  className="text-brand-pine-dark mb-2"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(1.25rem, 2vw, 1.55rem)",
                    fontWeight: 700,
                    lineHeight: 1.2
                  }}
                >
                  {t(focusedModule.title, locale)}
                </h3>
                <p className="mb-4 text-sm leading-[1.65] text-brand-pine-dark/75">
                  {t(focusedModule.summary, locale)}
                </p>

                <ul className="space-y-2.5">
                  {focusedModule.deliverables[locale].map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[0.88rem] leading-[1.6] text-brand-pine-dark/90"
                    >
                      <Check
                        size={16}
                        className="mt-1 shrink-0 text-brand-gold"
                        strokeWidth={2.4}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#efe7d9]/75 px-4 py-3 text-[0.82rem] leading-[1.58] text-brand-pine-dark/90">
                <Lightbulb
                  size={16}
                  className="mt-0.5 shrink-0 text-brand-gold-deep"
                />
                <span>{t(focusedModule.proInsight, locale)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Dynamic Scope Summary & Honest Fee Bar */}
        <div className="mt-7 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-gold/45 bg-brand-pine-dark p-6 text-brand-ivory shadow-[0_18px_42px_rgba(17,40,36,0.18)] sm:p-7 lg:flex-row lg:items-center">
          <div className="max-w-[700px]">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brand-gold">
                <Sparkles size={14} />
                {locale === "zh"
                  ? `已选模块（${selectedModules.length}/6）`
                  : `Your Custom Brief (${selectedModules.length}/6 Modules)`}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedModules.map((code) => (
                  <span
                    key={code}
                    className="rounded border border-brand-gold/50 bg-brand-gold/15 px-2 py-0.5 font-serif text-xs font-bold text-brand-gold"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>

            <p className="flex items-start gap-2 text-[0.88rem] leading-[1.65] text-brand-ivory/82">
              <ShieldCheck
                size={17}
                className="mt-0.5 shrink-0 text-brand-gold"
              />
              <span>{t(modules.feeNote, locale)}</span>
            </p>
          </div>

          <div className="flex flex-wrap shrink-0 gap-3">
            <a
              href={dynamicWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-gold px-5 py-3.5 text-brand-pine-dark transition-colors hover:bg-brand-ivory"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.8rem",
                letterSpacing: "0.13em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              <MessageCircle size={15} strokeWidth={2} />
              <span>
                {locale === "zh" ? "发送所选清单至 WhatsApp" : "Send Selected Scope"}
              </span>
            </a>

            <Link
              href={localizePath("/contact", locale)}
              className="inline-flex items-center gap-2 border border-brand-ivory/35 px-5 py-3.5 text-brand-ivory transition-colors hover:border-brand-gold hover:text-brand-gold"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.8rem",
                letterSpacing: "0.13em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              <span>{t(hero.primaryCta, locale)}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
