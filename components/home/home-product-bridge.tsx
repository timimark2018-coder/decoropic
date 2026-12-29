import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/content/home";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { ActionLink } from "@/components/shared/action-link";
import { HandDrawnLine, Reveal } from "@/components/ui";

type HomeProductBridgeProps = {
  locale: Locale;
};

const CATEGORY_PHOTOS: Record<string, { src: string; spanClass: string }> = {
  "tiles-flooring": { src: "/images/home/featured-grand-residence.jpg", spanClass: "lg:col-span-6" },
  furniture: { src: "/images/products/furniture.jpg", spanClass: "lg:col-span-6" },
  "bathroom-kitchen": { src: "/images/products/bathroom-kitchen.jpg", spanClass: "lg:col-span-4" },
  "lights-lighting": { src: "/images/products/lighting.jpg", spanClass: "lg:col-span-4" },
  "doors-windows": { src: "/images/products/doors-windows.jpg", spanClass: "lg:col-span-4" }
};

export function HomeProductBridge({ locale }: HomeProductBridgeProps) {
  const productCenterEyebrow =
    locale === "zh" ? "五大核心产品体系 · 佛山源头直供" : "Curated Categories · Direct from Foshan";

  return (
    <section
      id="home-product-bridge"
      className="relative bg-[#f7f3ec] pt-24 pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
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
                  {productCenterEyebrow}
                </span>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <h2
                className="mt-7 text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2rem, 4.2vw, 3.4rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em"
                }}
              >
                {t(homeContent.productCenterBridge.title, locale)}
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-7 max-w-[190px]">
                <HandDrawnLine variant="wave" height={20} color="var(--brand-gold)" strokeWidth={1.4} />
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-6 text-base leading-[1.75] text-brand-pine-dark/75 sm:text-lg">
                {t(homeContent.productCenterBridge.body, locale)}
              </p>
            </Reveal>
          </div>

          <Reveal delay={360}>
            <div className="flex flex-wrap gap-3">
              {homeContent.productCenterBridge.ctas.map((cta, index) => (
                <ActionLink
                  key={cta.label.en}
                  href={cta.href}
                  variant={index === 0 ? "primary" : "secondary"}
                  locale={locale}
                >
                  {t(cta.label, locale)}
                </ActionLink>
              ))}
            </div>
          </Reveal>
        </div>

        {/* 2+3 Architectural Bento Visual Product Gallery */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {homeContent.productCenterBridge.categories.map((category, idx) => {
            const media = CATEGORY_PHOTOS[category.slug] ?? {
              src: "/images/products/tiles.jpg",
              spanClass: "lg:col-span-4"
            };
            const isHeroRow = idx < 2;
            return (
              <Reveal key={category.slug} delay={160 + idx * 80} className={media.spanClass}>
                <Link
                  href={localizePath(`/products/${category.slug}`, locale)}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-pine-dark/10 bg-white shadow-sm transition-all hover:border-brand-gold/60 hover:shadow-md"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-brand-pine-dark/10 ${
                      isHeroRow ? "aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={media.src}
                      alt={t(category.title, locale)}
                      fill
                      sizes={
                        isHeroRow
                          ? "(max-width: 1024px) 100vw, 48vw"
                          : "(max-width: 1024px) 100vw, 32vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className="text-brand-pine-dark transition-colors group-hover:text-brand-gold"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: isHeroRow ? "1.4rem" : "1.25rem",
                          fontWeight: 700,
                          lineHeight: 1.25
                        }}
                      >
                        {t(category.title, locale)}
                      </h3>
                      <span className="text-brand-gold transition-transform group-hover:translate-x-1">→</span>
                    </div>
                    <p className="mt-3 text-sm leading-[1.7] text-brand-pine-dark/75">
                      {t(category.body, locale)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Regional quick tools */}
        <Reveal delay={500}>
          <p className="mt-10 text-sm leading-[1.8] text-brand-pine-dark/70">
            {locale === "zh" ? "区域项目实用参考：" : "Planning a regional shipment? Explore our "}
            <Link
              href={localizePath("/tools/container-calculator", locale)}
              className="text-brand-pine underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold"
            >
              {locale === "zh" ? "全球装柜与海运计算器" : "global container & port calculator"}
            </Link>
            {locale === "zh" ? "、" : ", "}
            <Link
              href={localizePath("/markets/australia", locale)}
              className="text-brand-pine underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold"
            >
              {locale === "zh" ? "澳大利亚中澳自贸零关税专区" : "Australia ChAFTA sourcing hub"}
            </Link>
            {locale === "zh" ? "，以及加纳项目 " : ", or our Ghana guides on "}
            <Link
              href={localizePath("/products/doors-windows", locale)}
              className="text-brand-pine underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold"
            >
              {locale === "zh" ? "铝合金门窗参考" : "aluminium window pricing"}
            </Link>
            {locale === "zh" ? " 与 " : " and "}
            <Link
              href={localizePath("/guides/sanitaryware-bathroom-import-ghana", locale)}
              className="text-brand-pine underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold"
            >
              {locale === "zh" ? "卫浴装修指南" : "bathroom fit-outs"}
            </Link>
            {locale === "zh" ? "。" : "."}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
