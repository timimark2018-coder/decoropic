"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  Bath,
  Blinds,
  Box,
  DoorOpen,
  Lamp,
  Layers,
  LayoutGrid,
  ShieldCheck,
  Sun
} from "lucide-react";
import type { Locale } from "@/content/types";
import {
  type ConsolidationCategory,
  type ContainerZoneId,
  diySourcingContent
} from "@/content/diy-sourcing-assistance";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { Reveal } from "@/components/ui";

const CATEGORY_ICONS: Record<ConsolidationCategory["icon"], typeof Layers> = {
  layers: Layers,
  cabinet: LayoutGrid,
  door: DoorOpen,
  sofa: Armchair,
  lamp: Lamp,
  bath: Bath,
  curtain: Blinds,
  sun: Sun
};

type Props = {
  locale: Locale;
};

export function ContainerConsolidationDeck({ locale }: Props) {
  const { consolidation } = diySourcingContent;
  const [activeCatId, setActiveCatId] = useState<string>(
    consolidation.categories[0].id
  );

  const activeCat =
    consolidation.categories.find((c) => c.id === activeCatId) ??
    consolidation.categories[0];

  const activeZone =
    consolidation.zones.find((z) => z.id === activeCat.zone) ??
    consolidation.zones[0];

  const selectZone = (zoneId: ContainerZoneId) => {
    const firstInZone = consolidation.categories.find((c) => c.zone === zoneId);
    if (firstInZone) setActiveCatId(firstInZone.id);
  };

  return (
    <section
      id="diy-container"
      className="relative scroll-mt-36 bg-[#f7f3ec] py-20 lg:py-24"
    >
      <div className="container-wide max-w-[1180px]">
        {/* Header */}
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
                ━━ {t(consolidation.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.85rem, 3.4vw, 2.85rem)",
                  fontWeight: 700,
                  lineHeight: 1.12
                }}
              >
                {t(consolidation.title, locale)}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <p className="max-w-[420px] text-sm leading-[1.7] text-brand-pine-dark/75">
              {t(consolidation.subtitle, locale)}
            </p>
          </Reveal>
        </div>

        {/* Interactive Split: Top/Left 40HQ Cutaway Schematic | Bottom/Right 8 Category Tiles */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT 6 COLS: Interactive Architectural 40HQ Container Cutaway SVG */}
          <div className="flex flex-col justify-between rounded-2xl border border-brand-pine-dark/12 bg-white p-5 shadow-sm sm:p-6 lg:col-span-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-pine-dark">
                  <Box size={14} className="text-brand-gold" />
                  {locale === "zh"
                    ? "40HQ 高柜科学分层配载图"
                    : "40HQ High-Cube Load Schematic"}
                </span>
                <span className="rounded-full bg-[#efe7d9] px-3 py-1 text-[0.7rem] font-semibold text-brand-pine-dark/80">
                  12.03m × 2.35m × 2.69m · ~68 CBM
                </span>
              </div>

              {/* Custom Architectural 40HQ Elevation Cutaway SVG */}
              <div className="overflow-hidden rounded-xl border border-brand-pine-dark/12 bg-[#112824] p-4">
                <svg
                  viewBox="0 0 560 230"
                  className="h-auto w-full"
                  role="img"
                  aria-label={
                    locale === "zh"
                      ? "40HQ 集装箱四大科学装柜分区示意图"
                      : "40HQ container four-zone professional loading cutaway diagram"
                  }
                >
                  {/* Container Outer Steel Shell */}
                  <rect
                    x="18"
                    y="22"
                    width="524"
                    height="168"
                    rx="6"
                    fill="#0d1f1c"
                    stroke="#ae9260"
                    strokeWidth="2"
                  />
                  {/* Corrugation subtle vertical ribs */}
                  {[70, 125, 180, 235, 290, 345, 400, 455, 510].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="24"
                      x2={x}
                      y2="188"
                      stroke="rgba(247,243,236,0.06)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* ZONE C: UPPER VOLUME CUBE (Top-Left to Top-Center) */}
                  <g
                    onClick={() => selectZone("upper")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="28"
                      y="32"
                      width="364"
                      height="52"
                      rx="4"
                      fill={
                        activeCat.zone === "upper"
                          ? "rgba(174, 146, 96, 0.34)"
                          : "rgba(247, 243, 236, 0.08)"
                      }
                      stroke={
                        activeCat.zone === "upper"
                          ? "#ae9260"
                          : "rgba(247,243,236,0.22)"
                      }
                      strokeWidth={activeCat.zone === "upper" ? 2.2 : 1}
                    />
                    <text
                      x="42"
                      y="54"
                      fill={activeCat.zone === "upper" ? "#ae9260" : "#f7f3ec"}
                      fontSize="10"
                      fontWeight="700"
                      letterSpacing="1.6"
                    >
                      ZONE C · {locale === "zh" ? "上层轻泡满容区" : "UPPER VOLUME CUBE"}
                    </text>
                    <text
                      x="42"
                      y="72"
                      fill="rgba(247,243,236,0.72)"
                      fontSize="10"
                    >
                      {locale === "zh"
                        ? "家具软装 / 窗帘 / 轻型护墙板（吃满 68 CBM 容积）"
                        : "Sofas, Mattresses, Curtains & Light Panels (Zero Air Waste)"}
                    </text>
                  </g>

                  {/* ZONE B: PROTECTED MID-CORE (Middle-Left to Center) */}
                  <g
                    onClick={() => selectZone("mid")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="28"
                      y="90"
                      width="364"
                      height="46"
                      rx="4"
                      fill={
                        activeCat.zone === "mid"
                          ? "rgba(174, 146, 96, 0.34)"
                          : "rgba(247, 243, 236, 0.08)"
                      }
                      stroke={
                        activeCat.zone === "mid"
                          ? "#ae9260"
                          : "rgba(247,243,236,0.22)"
                      }
                      strokeWidth={activeCat.zone === "mid" ? 2.2 : 1}
                    />
                    <text
                      x="42"
                      y="110"
                      fill={activeCat.zone === "mid" ? "#ae9260" : "#f7f3ec"}
                      fontSize="10"
                      fontWeight="700"
                      letterSpacing="1.6"
                    >
                      ZONE B · {locale === "zh" ? "中层熏蒸木箱防护区" : "PROTECTED MID-CORE"}
                    </text>
                    <text
                      x="42"
                      y="126"
                      fill="rgba(247,243,236,0.72)"
                      fontSize="10"
                    >
                      {locale === "zh"
                        ? "全屋定制橱衣柜 / 铝合金玻璃门窗（IPPC 熏蒸木箱 + 绑带）"
                        : "Custom Cabinetry & Glazed Aluminum Windows (IPPC Crates)"}
                    </text>
                  </g>

                  {/* ZONE A: HEAVY BASE LAYER (Bottom Floor) */}
                  <g
                    onClick={() => selectZone("base")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="28"
                      y="142"
                      width="364"
                      height="40"
                      rx="4"
                      fill={
                        activeCat.zone === "base"
                          ? "rgba(174, 146, 96, 0.38)"
                          : "rgba(247, 243, 236, 0.08)"
                      }
                      stroke={
                        activeCat.zone === "base"
                          ? "#ae9260"
                          : "rgba(247,243,236,0.22)"
                      }
                      strokeWidth={activeCat.zone === "base" ? 2.2 : 1}
                    />
                    <text
                      x="42"
                      y="160"
                      fill={activeCat.zone === "base" ? "#ae9260" : "#f7f3ec"}
                      fontSize="10"
                      fontWeight="700"
                      letterSpacing="1.6"
                    >
                      ZONE A · {locale === "zh" ? "底层承重配平区" : "HEAVY BASE LAYER"}
                    </text>
                    <text
                      x="42"
                      y="174"
                      fill="rgba(247,243,236,0.72)"
                      fontSize="10"
                    >
                      {locale === "zh"
                        ? "岩板 A 字钢架 / 瓷砖石材木托（压低重心、防超偏载）"
                        : "Porcelain Slabs on A-Frames & Tile Pallets (Lowest Center of Gravity)"}
                    </text>
                  </g>

                  {/* ZONE D: FRONT PRECISION & FRAGILE BAY (Right / Container Doors) */}
                  <g
                    onClick={() => selectZone("front")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="400"
                      y="32"
                      width="132"
                      height="150"
                      rx="4"
                      fill={
                        activeCat.zone === "front"
                          ? "rgba(174, 146, 96, 0.36)"
                          : "rgba(247, 243, 236, 0.08)"
                      }
                      stroke={
                        activeCat.zone === "front"
                          ? "#ae9260"
                          : "rgba(247,243,236,0.22)"
                      }
                      strokeWidth={activeCat.zone === "front" ? 2.2 : 1}
                    />
                    <text
                      x="466"
                      y="64"
                      fill={activeCat.zone === "front" ? "#ae9260" : "#f7f3ec"}
                      fontSize="10"
                      fontWeight="700"
                      letterSpacing="1.4"
                      textAnchor="middle"
                    >
                      ZONE D
                    </text>
                    <text
                      x="466"
                      y="82"
                      fill="#f7f3ec"
                      fontSize="10"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {locale === "zh" ? "近门精密区" : "PRECISION BAY"}
                    </text>
                    <text
                      x="466"
                      y="108"
                      fill="rgba(247,243,236,0.72)"
                      fontSize="9.5"
                      textAnchor="middle"
                    >
                      {locale === "zh" ? "灯饰 · 卫浴" : "Lighting · Bath"}
                    </text>
                    <text
                      x="466"
                      y="124"
                      fill="rgba(247,243,236,0.72)"
                      fontSize="9.5"
                      textAnchor="middle"
                    >
                      {locale === "zh" ? "光伏储能 · 五金箱" : "Solar · Hardware"}
                    </text>
                    <text
                      x="466"
                      y="166"
                      fill="#ae9260"
                      fontSize="9"
                      fontWeight="700"
                      letterSpacing="1.2"
                      textAnchor="middle"
                    >
                      {locale === "zh" ? "← 优先拆箱查验" : "DOOR ACCESS →"}
                    </text>
                  </g>

                  {/* Bottom Engineering Dimension Scale */}
                  <line
                    x1="18"
                    y1="208"
                    x2="542"
                    y2="208"
                    stroke="rgba(174,146,96,0.45)"
                    strokeWidth="1"
                  />
                  <text
                    x="280"
                    y="222"
                    fill="rgba(247,243,236,0.65)"
                    fontSize="9.5"
                    letterSpacing="1.5"
                    textAnchor="middle"
                  >
                    {locale === "zh"
                      ? "重下轻上 · 熏蒸防潮 · 按房号贴唛 · 单柜最高承载 ~26.5 吨"
                      : "HEAVY-BOTTOM / LIGHT-TOP · IPPC CRATED · ROOM-CODED · MAX ~26.5 TONS"}
                  </text>
                </svg>
              </div>
            </div>

            {/* Active Zone & Selected Category Engineering Readout */}
            <div className="mt-4 rounded-xl border border-brand-gold/35 bg-[#f7f3ec] p-4 sm:p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-brand-pine-dark px-2.5 py-0.5 font-serif text-xs font-bold text-brand-gold">
                  {activeZone.code} · {t(activeZone.label, locale)}
                </span>
                <span className="text-[0.72rem] font-semibold text-brand-pine-dark/65">
                  {t(activeZone.position, locale)}
                </span>
              </div>

              <p className="text-[0.86rem] leading-[1.6] text-brand-pine-dark/85">
                {t(activeZone.rule, locale)}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-brand-pine-dark/10 pt-3">
                <div className="flex items-start gap-2 text-xs text-brand-pine-dark">
                  <ShieldCheck
                    size={15}
                    className="mt-0.5 shrink-0 text-brand-gold-deep"
                  />
                  <span>
                    <strong>
                      {locale === "zh" ? "当前品类工艺：" : "Category Protocol: "}
                    </strong>
                    {t(activeCat.engineeringNote, locale)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 6 COLS: 8 Interactive Category Explorer Cards */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {consolidation.categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.icon];
                const isActive = cat.id === activeCatId;
                const zoneObj = consolidation.zones.find(
                  (z) => z.id === cat.zone
                );
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveCatId(cat.id)}
                    onClick={() => setActiveCatId(cat.id)}
                    className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-brand-gold bg-brand-pine-dark text-brand-ivory shadow-[0_12px_28px_rgba(17,40,36,0.16)]"
                        : "border-brand-pine-dark/10 bg-white text-brand-pine-dark hover:border-brand-gold/60"
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-brand-gold/20 text-brand-gold"
                            : "bg-[#f7f3ec] text-brand-pine-dark"
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      {zoneObj && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] ${
                            isActive
                              ? "bg-brand-gold text-brand-pine-dark"
                              : "bg-[#efe7d9] text-brand-pine-dark/70"
                          }`}
                        >
                          {zoneObj.code}
                        </span>
                      )}
                    </div>

                    <h3
                      className={
                        isActive ? "text-brand-ivory" : "text-brand-pine-dark"
                      }
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "0.98rem",
                        fontWeight: 700,
                        lineHeight: 1.3
                      }}
                    >
                      {t(cat.name, locale)}
                    </h3>

                    <p
                      className={`mt-1.5 text-[0.75rem] leading-snug ${
                        isActive ? "text-brand-gold" : "text-brand-pine-dark/60"
                      }`}
                    >
                      {t(cat.packingSpec, locale)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Direct Link to Global Container Calculator */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-gold/30 bg-[#efe7d9] px-5 py-3.5">
              <span className="text-xs font-semibold text-brand-pine-dark/85">
                {locale === "zh"
                  ? "想提前算清楚您的项目需要 20GP 还是 40HQ？"
                  : "Want to estimate whether your build fits a 20GP or 40HQ container?"}
              </span>
              <Link
                href={localizePath("/tools/container-calculator", locale)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-pine-dark underline decoration-brand-gold underline-offset-4 transition-colors hover:text-brand-gold-deep"
              >
                <span>
                  {locale === "zh" ? "打开全球装柜计算器" : "Open Container Calculator"}
                </span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
