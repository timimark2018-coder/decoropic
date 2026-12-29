import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/content/home";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n/content";
import { resolveSiteHref } from "@/lib/utils/site-links";
import { Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

const HERO_PROOF_STRIP = [
  {
    value: "26",
    label: { en: "Years · Materials & Global Trade", zh: "年建材与国际贸易双经验" }
  },
  {
    value: "1,000+",
    label: { en: "Vetted Foshan Factories", zh: "家佛山严选源头工厂" }
  },
  {
    value: "30+",
    label: { en: "Countries Shipped", zh: "个出口与服务国家" }
  },
  {
    value: "200+",
    label: { en: "Projects Delivered", zh: "个全球交付项目" }
  }
] as const;

export function HomeHero({ locale }: Props) {
  const { hero } = homeContent;

  return (
    <section
      id="home-hero"
      className="relative isolate w-full overflow-hidden bg-[#0e1e1b]"
    >
      {/* Full-viewport unobstructed panoramic architectural interior photograph */}
      <div className="absolute inset-0 editorial-hero-zoom" aria-hidden>
        <Image
          src="/images/home/home-hero-panoramic.jpg"
          alt={
            locale === "zh"
              ? "Decoropic 一站式全案豪华别墅客厅、中岛厨房、连纹大理石背景墙与全景海景泳池落地门"
              : "Panoramic double-height luxury coastal villa interior uniting marble feature wall, walnut millwork, island kitchen, panoramic doors and bespoke chandelier by Decoropic"
          }
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Clean bottom-only vignette: top 70% of the panoramic villa breathes completely unobstructed */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1916]/95 via-[#0b1916]/35 via-35% to-transparent" />
      </div>

      {/* Full-screen container pushing editorial dock cleanly to the bottom lower-third */}
      <div className="relative z-10 flex min-h-[88svh] lg:min-h-[92svh] flex-col justify-end pt-32 pb-8 lg:pb-10">
        <div className="container-wide">
          {/* Lower-third compact editorial headline + CTAs */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-12 bg-brand-gold shrink-0" />
                  <span
                    className="text-brand-gold"
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.26em",
                      textTransform: "uppercase"
                    }}
                  >
                    {t(hero.eyebrow, locale)}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <h1
                  className="mt-4 text-brand-ivory"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(2.15rem, 4.6vw, 4.25rem)",
                    fontWeight: 800,
                    lineHeight: 1.04,
                    letterSpacing: "-0.025em"
                  }}
                >
                  {locale === "zh" ? (
                    <>
                      一站式整案室内解决方案，
                      <span className="text-brand-gold font-normal italic">交付全球。</span>
                    </>
                  ) : (
                    <>
                      One-Stop Interior Solutions,{" "}
                      <span className="text-brand-gold font-normal italic">Delivered Worldwide.</span>
                    </>
                  )}
                </h1>
              </Reveal>

              <Reveal delay={260}>
                <p className="mt-3.5 max-w-[700px] text-sm leading-[1.65] text-brand-ivory/85 sm:text-base">
                  {locale === "zh"
                    ? "深化设计 · 1,000+ 佛山严选源头工厂 · 驻厂质检与满柜集运 · 全球出口交付（加纳本地全包落地）"
                    : "Budget-led design · 1,000+ vetted Foshan factories · Pre-shipment QC & consolidation · Worldwide export (turnkey in Ghana)"}
                </p>
              </Reveal>
            </div>

            {/* Compact right CTA dock */}
            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Reveal delay={340}>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={resolveSiteHref("/contact", locale)}
                    className="inline-flex items-center gap-2 bg-brand-gold px-6 py-3.5 text-brand-pine-dark transition-colors hover:bg-brand-ivory"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "0.8rem",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      fontWeight: 700
                    }}
                  >
                    <span>{locale === "zh" ? "开始您的项目" : "Start Your Project"}</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href={resolveSiteHref("/estimator", locale)}
                    className="inline-flex items-center gap-2 border border-brand-ivory/40 bg-[#0b1916]/45 px-5 py-3.5 text-brand-ivory backdrop-blur-md transition-colors hover:border-brand-gold hover:text-brand-gold"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "0.8rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      fontWeight: 700
                    }}
                  >
                    <span>{locale === "zh" ? "60 秒测算预算" : "60-Sec Estimator"}</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Sleek bottom architectural proof strip */}
          <Reveal delay={440}>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-brand-ivory/20 pt-5 sm:grid-cols-4 lg:gap-8">
              {HERO_PROOF_STRIP.map((stat) => (
                <div key={stat.label.en} className="flex items-baseline gap-3">
                  <span
                    className="text-brand-gold leading-none"
                    style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.35rem, 2.1vw, 1.8rem)", fontWeight: 800 }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[0.72rem] leading-snug tracking-wide text-brand-ivory/80">
                    {locale === "zh" ? stat.label.zh : stat.label.en}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Subtle architectural corner frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-6 h-14 w-14 border-t border-r border-brand-gold/55 sm:right-10 sm:top-10"
      />
    </section>
  );
}
