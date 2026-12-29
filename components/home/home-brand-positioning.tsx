import Image from "next/image";
import { homeContent } from "@/content/home";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n/content";
import { HandDrawnLine, Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

const BRAND_METRICS = [
  {
    value: "26",
    label: { en: "Years · Building Materials & Global Trade", zh: "年建材行业与国际贸易双经验" }
  },
  {
    value: "1,000+",
    label: { en: "Vetted Foshan & Guangdong Factories", zh: "家佛山及广东严选合作工厂" }
  },
  {
    value: "30+",
    label: { en: "Countries & Markets Shipped", zh: "个全球出口与服务市场" }
  },
  {
    value: "200+",
    label: { en: "Projects Delivered Worldwide", zh: "全球交付住宅与酒店项目" }
  }
] as const;

export function HomeBrandPositioning({ locale }: Props) {
  const { brandPositioning } = homeContent;
  const brandEyebrow = locale === "zh" ? "品牌立场 · 26 年双经验底蕴" : "Brand Positioning · 26 Years Dual Expertise";
  const titleText = t(brandPositioning.title, locale);
  const titleParts =
    locale === "zh" ? splitTitleChinese(titleText) : splitTitleEnglish(titleText);

  return (
    <section
      id="home-brand-positioning"
      className="relative bg-[#f7f3ec] pt-24 pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
      />

      <div className="container-wide">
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
              {brandEyebrow}
            </span>
          </div>
        </Reveal>

        {/* Asymmetric editorial narrative + 2-photo Foshan-to-World visual diptych */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left narrative (6 cols) */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <h2
                className="text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2.1rem, 4.4vw, 3.65rem)",
                  fontWeight: 800,
                  lineHeight: 1.07,
                  letterSpacing: "-0.025em"
                }}
              >
                {titleParts.before}
                <span className="text-brand-gold" style={{ fontWeight: 400, fontStyle: "italic" }}>
                  {titleParts.connector}
                </span>
                {titleParts.after}
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 max-w-[220px]">
                <HandDrawnLine variant="wave" height={22} color="var(--brand-gold)" strokeWidth={1.4} />
              </div>
            </Reveal>

            <Reveal delay={340}>
              <blockquote
                className="mt-8 text-brand-gold"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.35rem, 2.2vw, 1.9rem)",
                  fontWeight: 400,
                  fontStyle: "italic",
                  lineHeight: 1.35
                }}
              >
                “{t(brandPositioning.pullQuote, locale)}”
              </blockquote>
            </Reveal>

            <Reveal delay={440}>
              <p className="mt-6 text-base leading-[1.8] text-brand-pine-dark/80 sm:text-[1.03rem]">
                {t(brandPositioning.body, locale)}
              </p>
            </Reveal>
          </div>

          {/* Right visual diptych (6 cols): Foshan Source + Delivered Overseas Luxury */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
              <Reveal delay={220} className="sm:col-span-7">
                <figure>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand-gold/30 shadow-[0_18px_45px_rgba(17,40,36,0.12)]">
                    <Image
                      src="/images/diy-sourcing/foshan-material-salon.jpg"
                      alt={
                        locale === "zh"
                          ? "Decoropic 佛山总部主材对标室：石材、胡桃木作、黄铜五金与深化图纸"
                          : "Decoropic Foshan material salon aligning stone, walnut millwork, brass hardware and CAD drawings"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 32vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">
                    {locale === "zh" ? "01 · 佛山源头总部主材选样室" : "01 · Foshan Sourcing Hub"}
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={360} className="sm:col-span-5 sm:mt-10">
                <figure>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-brand-gold/30 shadow-[0_18px_45px_rgba(17,40,36,0.12)]">
                    <Image
                      src="/images/diy-sourcing/hero-villa-salon.jpg"
                      alt={
                        locale === "zh"
                          ? "采用佛山一站式整案材料交付的海外现代别墅客厅实景"
                          : "Completed overseas luxury villa interior delivered with coordinated Foshan architectural finishes"
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">
                    {locale === "zh" ? "02 · 全球海外实景交付" : "02 · Global Site Delivery"}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal 4-Metric Monumental Bar */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-brand-gold/30 pt-12 lg:mt-20 lg:grid-cols-4 lg:gap-10">
          {BRAND_METRICS.map((stat, idx) => (
            <Reveal key={stat.value + stat.label.en} delay={240 + idx * 100}>
              <div className="flex flex-col">
                <span
                  className="text-brand-pine-dark leading-none"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(2.75rem, 5vw, 4.5rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.04em"
                  }}
                >
                  {stat.value}
                </span>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="h-px w-7 bg-brand-gold shrink-0" />
                  <span
                    className="text-brand-pine-dark/75"
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      lineHeight: 1.45
                    }}
                  >
                    {locale === "zh" ? stat.label.zh : stat.label.en}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function splitTitleEnglish(text: string): { before: string; connector: string; after: string } {
  const marker = " to ";
  const idx = text.indexOf(marker);
  if (idx === -1) return { before: text, connector: "", after: "" };
  return {
    before: text.slice(0, idx) + " ",
    connector: "to",
    after: " " + text.slice(idx + marker.length)
  };
}

function splitTitleChinese(text: string): { before: string; connector: string; after: string } {
  const marker = "，到";
  const idx = text.indexOf(marker);
  if (idx === -1) return { before: text, connector: "", after: "" };
  return {
    before: text.slice(0, idx) + "，",
    connector: "到",
    after: text.slice(idx + marker.length)
  };
}
