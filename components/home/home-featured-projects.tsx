import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import { localizePath } from "@/lib/utils/site-links";
import { HandDrawnLine, Reveal } from "@/components/ui";
import { ActionLink } from "@/components/shared/action-link";

type Props = {
  locale: Locale;
};

const SHOWCASE_PROJECTS = [
  {
    slug: "/projects/10-accra-pool-villa-design",
    image: "/projects/10-accra-pool-villa-design/pool-terrace.webp",
    tag: { en: "Private Villa · Full Exterior & Interior", zh: "私人泳池别墅 · 全案设计与供应" },
    title: { en: "Signature Pool Villa & Resort Terrace", zh: "现代热带泳池别墅与庭院软装" },
    scope: {
      en: "Stone cladding · Thermal-break glazing · Outdoor pergolas · Lighting & furniture",
      zh: "天然石材外立面 · 系统铝合金门窗 · 户外凉亭家具 · 全宅灯光"
    },
    spanClass: "lg:col-span-7"
  },
  {
    slug: "/projects/11-accra-hotel-lobby-restaurant",
    image: "/projects/11-accra-hotel-lobby-restaurant/lobby-reception.webp",
    tag: { en: "Hospitality · Full FF&E", zh: "精品酒店 · 整套公区与客房 FF&E" },
    title: { en: "Boutique Hotel Grand Lobby & Reception", zh: "星级酒店挑空大堂与接待台定制" },
    scope: {
      en: "Waterjet marble medallion · Custom reception millwork · Crystal chandelier",
      zh: "水刀拼花大理石地面 · 定制胡桃木接待台 · 大型艺术水晶吊灯"
    },
    spanClass: "lg:col-span-5"
  },
  {
    slug: "/projects/02-cantonments-penthouse",
    image: "/projects/02-cantonments-penthouse/open-plan-living.webp",
    tag: { en: "Penthouse · Whole-Home Package", zh: "海景大平层 · 全屋一站式配套" },
    title: { en: "Open-Plan Coastal Penthouse Residence", zh: "全景落地窗大平层客厅与餐厨整装" },
    scope: {
      en: "Porcelain flooring · Bespoke kitchen & cabinetry · Leather seating & brass lighting",
      zh: "大规格通铺瓷砖 · 定制橱柜木作 · 意式真皮沙发与黄铜灯饰"
    },
    spanClass: "lg:col-span-5"
  },
  {
    slug: "/projects",
    image: "/images/home/featured-grand-residence.jpg",
    tag: { en: "Luxury Residence · Bespoke Millwork", zh: "奢华官邸 · 连纹岩板与高定木作体系" },
    title: { en: "Grand Living Salon, Island Kitchen & Marble Wall", zh: "连纹奢石背景墙、中岛厨房与会客厅整案" },
    scope: {
      en: "Book-matched porcelain slabs · Fluted walnut panels · Waterfall marble island & brass pendant",
      zh: "连纹岩板背景墙 · 格栅胡桃木护墙 · 整体大理石岛台厨房与黄铜雪花石吊灯"
    },
    spanClass: "lg:col-span-7"
  }
] as const;

export function HomeFeaturedProjects({ locale }: Props) {
  const eyebrow =
    locale === "zh" ? "精选实景交付 · 200+ 工程与住宅项目" : "Selected Works · 200+ Projects Delivered";
  const title =
    locale === "zh"
      ? "把设计蓝图，真实落成每一座空间。"
      : "Real spaces, shaped from one coordinated supply chain.";
  const subtitle =
    locale === "zh"
      ? "涵盖私人别墅、海景公寓、精品酒店大堂与餐饮会所——每一处石材纹理、木作收口与灯光色温，皆出自统一深化标准。"
      : "From private pool villas and coastal penthouses to boutique hotel lobbies — every slab, millwork joint and luminaire coordinated under one roof in Foshan.";

  return (
    <section
      id="home-featured-projects"
      className="relative bg-[#efe7d9] py-24 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
      />

      <div className="container-wide">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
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

            <Reveal delay={120}>
              <h2
                className="mt-7 text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2.1rem, 4.6vw, 3.75rem)",
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em"
                }}
              >
                {title}
              </h2>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-7 max-w-[200px]">
                <HandDrawnLine variant="wave" height={20} color="var(--brand-gold)" strokeWidth={1.4} />
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="mt-6 text-base leading-[1.75] text-brand-pine-dark/75 sm:text-lg">
                {subtitle}
              </p>
            </Reveal>
          </div>

          <Reveal delay={340}>
            <ActionLink href="/projects" variant="secondary" locale={locale}>
              {locale === "zh" ? "浏览全部项目案例" : "View All Projects"}
            </ActionLink>
          </Reveal>
        </div>

        {/* Clean Architectural Gallery Grid — 100% Unobstructed HD Photography + Editorial Caption Below */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {SHOWCASE_PROJECTS.map((item, idx) => (
            <Reveal key={item.title.en} delay={150 + idx * 80} className={item.spanClass}>
              <Link
                href={localizePath(item.slug, locale)}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-pine-dark/10 bg-[#f7f3ec] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/70 hover:shadow-lg"
              >
                {/* Unobstructed High-Resolution Image Frame — aligned horizontal baseline across each Bento row */}
                <div className="relative h-[240px] w-full overflow-hidden bg-brand-pine-dark/5 sm:h-[300px] lg:h-[350px]">
                  <Image
                    src={item.image}
                    alt={locale === "zh" ? item.title.zh : item.title.en}
                    fill
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>

                {/* Clean Editorial Caption Below Image */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p
                    className="text-brand-gold"
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase"
                    }}
                  >
                    {locale === "zh" ? item.tag.zh : item.tag.en}
                  </p>
                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <h3
                      className="text-brand-pine-dark transition-colors group-hover:text-brand-gold"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "clamp(1.25rem, 1.8vw, 1.55rem)",
                        fontWeight: 700,
                        lineHeight: 1.25
                      }}
                    >
                      {locale === "zh" ? item.title.zh : item.title.en}
                    </h3>
                    <span className="shrink-0 text-brand-gold transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.65] text-brand-pine-dark/70">
                    {locale === "zh" ? item.scope.zh : item.scope.en}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
