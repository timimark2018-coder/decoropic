"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, Globe, Layers, RotateCw, Ruler, Scale, ShieldCheck } from "lucide-react";
import type { Locale } from "@/content/types";
import { HandDrawnLine, Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

const REASONS = [
  {
    numeral: "01",
    Icon: Award,
    keyword: { en: "26 Years Dual Expertise", zh: "26 年建材与国贸双经验" },
    tagline: { en: "Building Materials × Global Trade", zh: "制造工艺 × 跨国贸易双精通" },
    detail: {
      en: "We master porcelain calibres, thermal-break aluminium profiles and moisture-resistant joinery alongside Incoterms, export compliance and container logistics.",
      zh: "既精通瓷砖色号、断桥铝门窗壁厚与防潮定制木作工艺，又深谙国际贸易条款、合规单证与海运配柜实操。"
    },
    image: "/images/home/why-materials-trade.jpg",
    shortCaption: {
      en: "Foshan material specification & global trade coordination",
      zh: "佛山建材工艺参数深化与跨国出口全链路协同"
    }
  },
  {
    numeral: "02",
    Icon: Layers,
    keyword: { en: "Whole-Project Scope", zh: "全屋跨品类一站统筹" },
    tagline: { en: "8 Categories · One Unified Voice", zh: "八大主材品类 · 统一设计语言" },
    detail: {
      en: "Tiles, stone, custom cabinetry, doors, windows, sanitaryware, lighting and furniture aligned on one table — never pieced together from unrelated vendors.",
      zh: "瓷砖岩板、定制橱衣柜、门窗、卫浴、灯饰与成品家具同桌比色定标，告别多头零散采购导致的色差与风格割裂。"
    },
    image: "/images/diy-sourcing/foshan-material-salon.jpg",
    shortCaption: {
      en: "Foshan material salon — stone, walnut, brass & textiles aligned",
      zh: "佛山总部选样室 —— 石材、木作、五金与面料排产前同桌定标"
    }
  },
  {
    numeral: "03",
    Icon: Ruler,
    keyword: { en: "Drawings & Local Standards", zh: "图纸与目的国标准先行" },
    tagline: { en: "110V/220V · Climate · Millimeter Fit", zh: "电压水电 · 耐候配置 · 毫米级深化" },
    detail: {
      en: "We verify architectural layouts, opening schedules, destination voltage (110V/220V, 50/60Hz) and plumbing rough-ins before production begins.",
      zh: "下单前逐房复核建筑平面、门窗洞口、目的国电压频率（110V/220V）与给排水点位，从源头杜绝海外现场返工。"
    },
    image: "/images/projects/villas/east-legon/design-overview.jpg",
    shortCaption: {
      en: "Verified CAD plans, elevations & destination MEP schedules",
      zh: "深化 CAD 平面立面与目的国水电点位提前复核"
    }
  },
  {
    numeral: "04",
    Icon: Scale,
    keyword: { en: "Budget-Led Factory Value", zh: "预算导向 · 源头多档对标" },
    tagline: { en: "1,000+ Vetted Foshan Factories", zh: "1,000+ 严选合作源头制造厂" },
    detail: {
      en: "Compare 2–3 pre-qualified factories per category side by side — directing budget into signature hero finishes while staying disciplined everywhere else.",
      zh: "每品类严选 2–3 家实力工厂实物比质比价，把预算精准投入核心视觉空间，实现高质价比落地。"
    },
    image: "/images/diy-sourcing/foshan-factory-shortlist.jpg",
    shortCaption: {
      en: "Multi-tier Foshan factory benchmarking with real sample specs",
      zh: "多档位佛山实力源头工厂实物参数横向比质比价"
    }
  },
  {
    numeral: "05",
    Icon: ShieldCheck,
    keyword: { en: "100% QC & Full-Cube Export", zh: "驻厂验货与满柜加固发运" },
    tagline: { en: "Sealed Samples · Foshan Consolidation", zh: "签字封样质检 · 佛山总仓集货" },
    detail: {
      en: "Every batch passes on-site Foshan inspection against signed master samples before balance release, then consolidates into braced, fumigated 20GP/40HQ loads.",
      zh: "尾款放行前逐厂对照封样实拍验货，统一入佛山总仓精细配载与熏蒸木箱防震加固，安全直发全球港口。"
    },
    image: "/images/diy-sourcing/foshan-qc-real.jpg",
    shortCaption: {
      en: "On-site Foshan factory QC against signed master samples",
      zh: "佛山合作工厂一线实拍验货与满柜防震加固配载"
    }
  },
  {
    numeral: "06",
    Icon: Globe,
    keyword: { en: "Global Handover Support", zh: "全球交付与远程工程护航" },
    tagline: { en: "English CAD · Live Video · Ghana Turnkey", zh: "英文安装图 · 视频指导 · 加纳全包" },
    detail: {
      en: "Shipments arrive room-coded in English with clear CAD installation drawings and live Foshan video support worldwide — backed by our 20-year turnkey team in Ghana.",
      zh: "全套货物按房间英文编码贴标，配套清晰英文 CAD 安装图与佛山工程师实时视频答疑，加纳更享 20 年本地驻场全包落地。"
    },
    image: "/images/diy-sourcing/overseas-install-support.jpg",
    shortCaption: {
      en: "Room-coded crates, English CAD sheets & live video support",
      zh: "按房号英文编码装箱、安装图纸与佛山团队实时视频指导"
    }
  }
] as const;

export function HomeWhyChooseUs({ locale }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tappedIdx, setTappedIdx] = useState<number | null>(null);
  const active = REASONS[activeIdx] ?? REASONS[0];

  return (
    <section
      id="home-why-choose-us"
      className="relative bg-[#f7f3ec] pt-24 pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
      />

      <div className="container-wide">
        {/* Top Section Header */}
        <div className="max-w-[820px]">
          <Reveal>
            <div className="flex items-center gap-3 text-brand-gold">
              <span className="h-[2px] w-16 bg-brand-gold" />
              <span
                className="text-brand-gold"
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase"
                }}
              >
                {locale === "zh" ? "为什么选择 DECOROPIC" : "Why Decoropic"}
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2
              className="mt-7 text-brand-pine-dark"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2.05rem, 4.2vw, 3.5rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.025em"
              }}
            >
              {locale === "zh"
                ? "全球客户托付整案项目的六个理由。"
                : "Six reasons global clients trust us with their projects."}
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-6 max-w-[190px]">
              <HandDrawnLine variant="wave" height={18} color="var(--brand-gold)" strokeWidth={1.4} />
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p
              className="mt-5 text-brand-gold italic"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.1rem, 1.6vw, 1.38rem)",
                lineHeight: 1.45
              }}
            >
              {locale === "zh"
                ? "我们不只是出口零散单品——我们交付经得起跨国落地考验的完整项目。"
                : "We don't just export loose products. We engineer complete cross-border project delivery."}
            </p>
          </Reveal>
        </div>

        {/* Pixel-Balanced 12-Col Split: Left Dual HD Visual Stack (748px) | Right 2×3 3D Auto-Flip Cards (748px) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* LEFT: Dual Unobstructed HD Visual Stack (exact height match: 364 + 20 + 364 = 748px) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Top Synchronized HD Photo Card */}
            <div className="flex flex-col overflow-hidden rounded-xl border border-brand-gold/45 bg-white shadow-[0_14px_34px_rgba(17,40,36,0.09)] lg:h-[364px]">
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-brand-pine-dark/5 lg:aspect-auto">
                {REASONS.map((item, idx) => (
                  <Image
                    key={item.image}
                    src={item.image}
                    alt={locale === "zh" ? item.shortCaption.zh : item.shortCaption.en}
                    fill
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={`object-cover transition-opacity duration-500 ${
                      idx === activeIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3 border-t border-brand-gold/25 bg-[#f7f3ec] px-4 py-3.5">
                <span className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded bg-brand-pine-dark text-[0.7rem] font-bold tracking-wider text-brand-gold">
                  {active.numeral}
                </span>
                <p className="truncate text-xs font-medium tracking-wide text-brand-pine-dark/80">
                  {locale === "zh" ? active.shortCaption.zh : active.shortCaption.en}
                </p>
              </div>
            </div>

            {/* Bottom Companion Craftsmanship HD Photo Card */}
            <div className="hidden flex-col overflow-hidden rounded-xl border border-brand-pine-dark/12 bg-white shadow-sm lg:flex lg:h-[364px]">
              <div className="relative w-full flex-1 overflow-hidden bg-brand-pine-dark/5">
                <Image
                  src="/images/home/why-precision-detail.jpg"
                  alt={
                    locale === "zh"
                      ? "全屋格栅胡桃木定制木作、温润洞石墙地通铺与窄边古铜玻璃枢轴门毫米级实景收口"
                      : "Precision fluted American walnut cabinetry, honed travertine wall cladding and bronze glass pivot door architectural detail"
                  }
                  fill
                  quality={85}
                  sizes="42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-2.5 border-t border-brand-pine-dark/10 bg-white px-4 py-3.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                <p className="truncate text-xs font-medium tracking-wide text-brand-pine-dark/70">
                  {locale === "zh"
                    ? "全屋毫米级收口实景 · 鼠标移至右侧卡片自动翻转并切换主图"
                    : "Whole-house finish harmony · Hover any card (01–06) to flip & inspect"}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: 2×3 Uniform 3D Hover-Flip Cards (exact height match: 236×3 + 20×2 = 748px) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((item, idx) => {
              const Icon = item.Icon;
              const isTapped = tappedIdx === idx;
              return (
                <button
                  key={item.numeral}
                  type="button"
                  data-flipped={isTapped ? "true" : "false"}
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    if (tappedIdx !== null && tappedIdx !== idx) {
                      setTappedIdx(null);
                    }
                  }}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx);
                    setTappedIdx((prev) => (prev === idx ? null : idx));
                  }}
                  aria-label={`${item.numeral} ${locale === "zh" ? item.keyword.zh : item.keyword.en}`}
                  className="flip-card group block h-[236px] w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f3ec] rounded-xl"
                >
                  <div className="flip-card-inner">
                    {/* FRONT FACE: Clean Minimalist Icon + Keyword Theme */}
                    <div className="flip-card-face flip-card-front flex flex-col items-center justify-center rounded-xl border border-brand-pine-dark/12 bg-white px-6 py-6 text-center shadow-[0_8px_24px_rgba(17,40,36,0.05)]">
                      <span className="absolute left-5 top-4 text-[0.7rem] font-bold tracking-[0.22em] text-brand-gold/85">
                        {item.numeral}
                      </span>
                      <span
                        aria-hidden
                        className="absolute right-4 top-4 text-brand-pine-dark/25 transition-colors duration-300 group-hover:text-brand-gold"
                      >
                        <RotateCw size={14} strokeWidth={1.75} />
                      </span>

                      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-gold/30 bg-[#f7f3ec] text-brand-pine-dark">
                        <Icon size={28} strokeWidth={1.5} />
                      </div>

                      <h3
                        className="text-brand-pine-dark"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "1.2rem",
                          fontWeight: 700,
                          lineHeight: 1.25
                        }}
                      >
                        {locale === "zh" ? item.keyword.zh : item.keyword.en}
                      </h3>

                      <p className="mt-2 text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-brand-pine-dark/55">
                        {locale === "zh" ? item.tagline.zh : item.tagline.en}
                      </p>
                    </div>

                    {/* BACK FACE: Deep Pine-Dark + Gold Border + Detailed Proof Copy */}
                    <div className="flip-card-face flip-card-back flex flex-col justify-between rounded-xl border-2 border-brand-gold bg-brand-pine-dark px-6 py-5 text-left text-brand-ivory shadow-[0_20px_44px_rgba(17,40,36,0.22)]">
                      <div>
                        <div className="flex items-center justify-between border-b border-brand-gold/30 pb-2.5">
                          <span
                            className="text-brand-ivory"
                            style={{
                              fontFamily: "var(--serif)",
                              fontSize: "1.02rem",
                              fontWeight: 700,
                              lineHeight: 1.25
                            }}
                          >
                            {locale === "zh" ? item.keyword.zh : item.keyword.en}
                          </span>
                          <span className="ml-2 shrink-0 text-xs font-bold tracking-[0.2em] text-brand-gold">
                            {item.numeral}
                          </span>
                        </div>

                        <p className="mt-3 text-[0.82rem] leading-[1.65] text-brand-ivory/90">
                          {locale === "zh" ? item.detail.zh : item.detail.en}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-brand-gold">
                        <Icon size={13} strokeWidth={1.75} className="shrink-0" />
                        <span className="truncate">
                          {locale === "zh" ? item.tagline.zh : item.tagline.en}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
