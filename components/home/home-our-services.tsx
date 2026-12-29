import Image from "next/image";
import { homeContent } from "@/content/home";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n/content";
import { HandDrawnLine, Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

const STAGE_VISUALS = [
  {
    src: "/images/projects/villas/east-legon/design-overview.jpg",
    shortEn: "Reviewing CAD layouts, opening schedules, 110V/220V specs and site dimensions before any order starts.",
    shortZh: "下单前逐房核验建筑平面、门窗尺寸表及目的国 110V/220V 水电标准（加纳支持上门复尺）。"
  },
  {
    src: "/images/diy-sourcing/foshan-factory-shortlist.jpg",
    shortEn: "Budget-led 3D concepts, unified material boards and tiered ex-factory cost schedules from our Foshan desk.",
    shortZh: "佛山设计部按目标预算出具平面/3D 方案、全屋统一主材板与多档位工厂级报价清单。"
  },
  {
    src: "/images/diy-sourcing/foshan-mpv-showroom.jpg",
    shortEn: "Direct sourcing across 1,000+ Foshan & Guangdong factories — remotely by sample box or via 5-day guided trips.",
    shortZh: "26 年双经验直连 1,000+ 佛山与珠三角源头工厂，支持样板箱远程定货或 5 天专车陪同看厂。"
  },
  {
    src: "/images/diy-sourcing/foshan-qc-real.jpg",
    shortEn: "100% pre-shipment factory QC against signed master samples with photo/video reports before balance payment.",
    shortZh: "尾款放行前逐厂对照签字封样实拍验货，出具图文与视频质检报告，确保大货零偏差。"
  },
  {
    src: "/images/diy-sourcing/solution-container-full.jpg",
    shortEn: "Foshan hub consolidation, fumigated crating, full-cube 20GP/40HQ loading and ChAFTA / Form E export compliance.",
    shortZh: "佛山总仓统一集货、熏蒸木箱加固配柜，办妥商业发票、提单及中澳/东盟等优惠原产地证。"
  },
  {
    src: "/images/diy-sourcing/overseas-install-support.jpg",
    shortEn: "Room-coded English crate labels, CAD installation drawings and live video engineering support worldwide (turnkey in Ghana).",
    shortZh: "逐房英文编码贴标、清晰 CAD 安装节点图及佛山工程师实时视频指引（加纳提供本地全包安装）。"
  }
] as const;

export function HomeOurServices({ locale }: Props) {
  const { services } = homeContent;

  return (
    <section
      id="home-our-services"
      className="relative bg-[#efe7d9] pt-24 pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
      />

      <div className="container-wide">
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
                {t(services.eyebrow, locale)}
              </span>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <h2
              className="mt-7 text-brand-pine-dark"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2.1rem, 4.6vw, 3.85rem)",
                fontWeight: 800,
                lineHeight: 1.07,
                letterSpacing: "-0.025em"
              }}
            >
              {t(services.title, locale)}
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-7 max-w-[210px]">
              <HandDrawnLine variant="wave" height={20} color="var(--brand-gold)" strokeWidth={1.4} />
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p
              className="mt-6 text-brand-gold"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.15rem, 1.9vw, 1.55rem)",
                fontStyle: "italic",
                lineHeight: 1.35
              }}
            >
              {t(services.subtitle, locale)}
            </p>
          </Reveal>
        </div>

        {/* Visual 3x2 Illustrated Delivery Journey Grid — clean unobstructed photos */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, idx) => {
            const number = String(idx + 1).padStart(2, "0");
            const visual = STAGE_VISUALS[idx] ?? STAGE_VISUALS[0];
            return (
              <Reveal key={item.title.en} delay={150 + idx * 80}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-brand-pine-dark/10 bg-[#f7f3ec] shadow-sm transition-shadow hover:shadow-md">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-pine-dark/5">
                    <Image
                      src={visual.src}
                      alt={t(item.title, locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2.5 flex items-center gap-3">
                      <span
                        className="text-brand-gold"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "1rem",
                          fontWeight: 700,
                          letterSpacing: "0.1em"
                        }}
                      >
                        {locale === "zh" ? `阶段 ${number}` : `STAGE ${number}`}
                      </span>
                      <span className="h-px flex-1 bg-brand-gold/35" />
                    </div>
                    <h3
                      className="text-brand-pine-dark"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.26rem",
                        fontWeight: 700,
                        lineHeight: 1.28
                      }}
                    >
                      {t(item.title, locale)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-brand-pine-dark/75">
                      {locale === "zh" ? visual.shortZh : visual.shortEn}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={500}>
          <div className="mt-14 flex items-center gap-4 border-t border-brand-gold/30 pt-8">
            <span className="h-px w-12 bg-brand-gold shrink-0" />
            <p
              className="text-brand-pine-dark/80 italic"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(1rem, 1.4vw, 1.2rem)", lineHeight: 1.55 }}
            >
              {t(services.endNote, locale)}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
