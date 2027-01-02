import Image from "next/image";
import Link from "next/link";
import { localizePath } from "@/lib/utils/site-links";
import type { Locale } from "@/content/types";
import { HandDrawnLine, Reveal } from "@/components/ui";

type Props = { locale: Locale };

const EXPORT_BADGES = [
  { en: "5–45 Days Sea Transit", zh: "5–45 天全球海运航程" },
  { en: "ChAFTA / Form E CO", zh: "中澳 / 东盟优惠原产地证" },
  { en: "110V & 220V Certified", zh: "110V / 220V 各国标准适配" },
  { en: "LCL · 20GP · 40HQ", zh: "拼箱 LCL · 20GP · 40HQ" }
] as const;

const GLOBAL_MARKETS = [
  {
    href: "/markets/middle-east",
    region: { en: "Middle East & GCC", zh: "中东与海湾地区（GCC）" },
    detail: {
      en: "UAE, Saudi Arabia, Qatar & Oman — hospitality FF&E, porcelain slabs and custom joinery shipped in 14–25 days.",
      zh: "阿联酋、沙特、卡塔尔与阿曼 —— 酒店 FF&E、岩板瓷砖与高定木作，14–25 天海运直达。"
    }
  },
  {
    href: "/markets/australia",
    region: { en: "Australia & Oceania", zh: "澳大利亚与大洋洲" },
    detail: {
      en: "ChAFTA Certificate of Origin for 0% duty eligibility on qualifying categories, aligned to local glazing & electrical specs.",
      zh: "提供中澳自贸协定（ChAFTA）原产地证助力合规享零关税，全面适配当地门窗与电压规范。"
    }
  },
  {
    href: "/markets/southeast-asia",
    region: { en: "Southeast Asia", zh: "东南亚市场" },
    detail: {
      en: "Singapore, Thailand, Vietnam, Malaysia & Indonesia — rapid 5–15 day sea transit with ACFTA Form E documentation.",
      zh: "新加坡、泰国、越南、马来西亚及印尼 —— 5–15 天快速海运直航，配套东盟 Form E 原产地证。"
    }
  },
  {
    href: "/markets/west-africa",
    region: { en: "West & Pan-Africa", zh: "西非及泛非市场" },
    detail: {
      en: "Nigeria, Côte d'Ivoire, Togo, Senegal, Kenya & South Africa — Form M / FDI compliant proforma packs and phased 40HQ loads.",
      zh: "尼日利亚、科特迪瓦、多哥、塞内加尔、肯尼亚及南非 —— 合规出口单证与分阶段 40HQ 满载配柜。"
    }
  },
  {
    href: "/markets/caribbean-latin-america",
    region: { en: "Caribbean & Latin America", zh: "加勒比与拉丁美洲" },
    detail: {
      en: "Coastal resort villas and boutique hotels — hurricane-rated glazing, 110V/60Hz lighting & optional off-grid solar consolidation.",
      zh: "海岛度假别墅与精品酒店 —— 抗风压门窗、110V/60Hz 照明适配及可选配太阳能储能设备同柜集运。"
    }
  },
  {
    href: "/markets/ghana",
    region: { en: "Ghana · Turnkey Benchmark", zh: "加纳 · 20 年全包交付基地" },
    detail: {
      en: "Our 20-year on-the-ground Accra hub offering full site measurement, Tema clearance support and direct installation teams.",
      zh: "深耕 20 年的阿克拉本地实景交付支点，提供上门复尺、特马港清关衔接与自有安装团队全包落地。"
    }
  }
] as const;

export function HomeGlobalSourcing({ locale }: Props) {
  const eyebrow =
    locale === "zh"
      ? "全球市场 · 26 年国际贸易与佛山源头直采"
      : "Global Markets · 26 Years in Materials & Trade";
  const title =
    locale === "zh"
      ? "立足佛山制造中心，服务全球多元化项目市场"
      : "One Foshan sourcing hub. Delivered to projects worldwide.";
  const body =
    locale === "zh"
      ? "无论您的别墅、酒店或商业开发项目位于中东、澳洲、东南亚、非洲、加勒比还是欧美，我们在佛山为您统筹深化设计、源头选厂、驻厂验货、一柜集运与合规出口单证；亦欢迎亲飞佛山体验 5 天专车看厂采购。"
      : "Whether your villa, hotel or development sits in the Middle East, Australia, Southeast Asia, Africa, the Caribbean, Europe or the Americas, our Foshan headquarters manages remote design, vetted factory sourcing, pre-shipment QC, container consolidation and compliant export paperwork — or hosts you for a guided 5-day Foshan buying trip.";

  return (
    <section
      id="home-global-markets"
      className="relative bg-[#efe7d9] py-24 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
      />

      <div className="container-wide">
        {/* Top split: Narrative + Real Consolidated Container Visual */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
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
                  {eyebrow}
                </span>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <h2
                className="mt-7 text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2rem, 4.3vw, 3.55rem)",
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em"
                }}
              >
                {title}
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-7 max-w-[200px]">
                <HandDrawnLine variant="wave" height={20} color="var(--brand-gold)" strokeWidth={1.4} />
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-6 text-base leading-[1.8] text-brand-pine-dark/80 sm:text-[1.03rem]">
                {body}
              </p>
            </Reveal>

            <Reveal delay={380}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {EXPORT_BADGES.map((badge) => (
                  <span
                    key={badge.en}
                    className="rounded-full border border-brand-gold/50 bg-[#f7f3ec] px-3.5 py-1.5 text-xs font-semibold text-brand-pine-dark"
                  >
                    {locale === "zh" ? badge.zh : badge.en}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={260}>
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-brand-gold/35 shadow-[0_18px_45px_rgba(17,40,36,0.14)]">
                  <Image
                    src="/images/diy-sourcing/solution-container-full.jpg"
                    alt={
                      locale === "zh"
                        ? "Decoropic 佛山集货仓 40HQ 集装箱专业熏蒸木箱防震加固满柜发运实景"
                        : "Decoropic Foshan hub 40HQ container professionally loaded with fumigated crates, air-bags and ratchet straps"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-pine-dark/65">
                  {locale === "zh"
                    ? "佛山总仓满载配柜 · 熏蒸木箱防震加固直发全球港口"
                    : "Foshan hub full-cube loading · Fumigated crating to global ports"}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* 6 Regional Market Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GLOBAL_MARKETS.map((market, idx) => (
            <Reveal key={market.href} delay={160 + idx * 60}>
              <Link
                href={localizePath(market.href, locale)}
                className="group flex h-full flex-col rounded-xl border border-brand-pine-dark/12 bg-white p-7 transition-all hover:border-brand-gold hover:shadow-md"
              >
                <span
                  className="text-brand-gold mb-2.5"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em"
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3
                  className="text-brand-pine-dark mb-2.5 transition-colors group-hover:text-brand-gold"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.32rem",
                    fontWeight: 700,
                    lineHeight: 1.25
                  }}
                >
                  {locale === "zh" ? market.region.zh : market.region.en}
                </h3>
                <p className="text-sm leading-[1.7] text-brand-pine-dark/75">
                  {locale === "zh" ? market.detail.zh : market.detail.en}
                </p>
                <span
                  className="mt-auto pt-4 text-brand-gold transition-colors group-hover:text-brand-pine-dark"
                  style={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase"
                  }}
                >
                  {locale === "zh" ? "查看港口与航程要点 →" : "Ports, transit & guide →"}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Dual Primary Global Sourcing CTAs */}
        <Reveal delay={460}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href={localizePath("/source-from-china", locale)}
              className="inline-flex items-center bg-brand-pine-dark text-brand-ivory px-7 py-4 transition-colors hover:bg-brand-pine-dark/90"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.84rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {locale === "zh" ? "中国整套材料采购与全球出口 →" : "Source Full Packages from China →"}
            </Link>
            <Link
              href={localizePath("/source-from-china/diy-sourcing-assistance", locale)}
              className="inline-flex items-center bg-brand-gold text-brand-pine-dark px-7 py-4 transition-colors hover:bg-brand-gold/90"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.84rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {locale === "zh" ? "佛山采购代理与 5 天看厂行程 →" : "Foshan Buying Agent & 5-Day Trip →"}
            </Link>
            <Link
              href={localizePath("/markets", locale)}
              className="inline-flex items-center border border-brand-pine-dark/25 bg-white/70 px-6 py-4 text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.84rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              {locale === "zh" ? "查看全部服务市场" : "All Global Markets"}
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-gold/35 bg-[#f7f3ec] px-5 py-4 sm:px-6">
            <p className="text-sm leading-relaxed text-brand-pine-dark/80">
              <span className="font-semibold text-brand-pine-dark">
                {locale === "zh"
                  ? "当地装修总包、室内设计师或建材展厅？"
                  : "Local fit-out contractor, interior designer, or showroom abroad?"}
              </span>{" "}
              {locale === "zh"
                ? "零加盟费接入佛山谈单设计、实体样板箱、千厂集运赋能与同城客户派单。"
                : "Plug into our $0-fee Foshan CAD, sample-box & 1,000-factory supply engine + receive local referrals."}
            </p>
            <Link
              href={localizePath(
                "/partners?utm_source=internal&utm_medium=home_global_markets&utm_campaign=global_partners_2027",
                locale
              )}
              className="shrink-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold-deep underline decoration-brand-gold/60 underline-offset-4 transition-colors hover:text-brand-pine-dark"
            >
              {locale === "zh" ? "了解全球合作伙伴计划 →" : "Global Partner Program →"}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
