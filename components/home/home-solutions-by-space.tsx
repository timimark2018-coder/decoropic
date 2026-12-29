import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/content/home";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { HandDrawnLine, Reveal } from "@/components/ui";
import { ActionLink } from "@/components/shared/action-link";

type Props = {
  locale: Locale;
};

const SPACE_IMAGES: Record<string, string> = {
  Home: "/images/diy-sourcing/hero-villa-salon.jpg",
  Building: "/images/solutions/entrance-hall.jpg",
  Building2: "/projects/09-accra-24-key-hotel-ffe/guestroom-main.webp",
  Briefcase: "/images/solutions/study.jpg",
  UtensilsCrossed: "/projects/11-accra-hotel-lobby-restaurant/buffet-dining.webp",
  Store: "/images/products/doors-windows.jpg"
};

export function HomeSolutionsBySpace({ locale }: Props) {
  const { solutionsBySpace } = homeContent;

  return (
    <section
      id="home-solutions-by-space"
      className="relative bg-[#f7f3ec] pt-24 pb-24 lg:pt-32 lg:pb-32 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
      />

      <div className="container-wide">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[780px]">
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
                  {t(solutionsBySpace.eyebrow, locale)}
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
                {t(solutionsBySpace.title, locale)}
              </h2>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-7 max-w-[200px]">
                <HandDrawnLine variant="wave" height={20} color="var(--brand-gold)" strokeWidth={1.4} />
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p
                className="mt-6 text-brand-pine-dark/80"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.1rem, 1.7vw, 1.4rem)",
                  fontStyle: "italic",
                  lineHeight: 1.45
                }}
              >
                {t(solutionsBySpace.subtitle, locale)}
              </p>
            </Reveal>
          </div>

          <Reveal delay={360}>
            <ActionLink href={solutionsBySpace.ctaHref} variant="primary" locale={locale}>
              {t(solutionsBySpace.ctaLabel, locale)}
            </ActionLink>
          </Reveal>
        </div>

        {/* 3x2 Unobstructed Architectural Space Cards (clean text below each photo) */}
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {solutionsBySpace.items.map((item, idx) => {
            const number = String(idx + 1).padStart(2, "0");
            const imgSrc = SPACE_IMAGES[item.icon] ?? "/images/home/home-hero.jpg";
            const href =
              "href" in item && item.href
                ? localizePath(item.href, locale)
                : localizePath("/solutions", locale);
            return (
              <Reveal key={item.title.en} delay={150 + idx * 75}>
                <Link
                  href={href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-pine-dark/10 bg-white shadow-sm transition-all hover:border-brand-gold/60 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-pine-dark/5">
                    <Image
                      src={imgSrc}
                      alt={t(item.title, locale)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2.5 flex items-center gap-3">
                      <span
                        className="text-brand-gold"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          letterSpacing: "0.12em"
                        }}
                      >
                        {number}
                      </span>
                      <span className="h-px flex-1 bg-brand-gold/30" />
                    </div>
                    <h3
                      className="text-brand-pine-dark transition-colors group-hover:text-brand-gold"
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        lineHeight: 1.25
                      }}
                    >
                      {t(item.title, locale)}
                    </h3>
                    <p
                      className="mt-2 text-brand-pine-dark/70 italic"
                      style={{ fontFamily: "var(--serif)", fontSize: "0.98rem", lineHeight: 1.5 }}
                    >
                      {t(item.quote, locale)}
                    </p>
                    {"ctaLabel" in item && item.ctaLabel && (
                      <span
                        className="mt-auto pt-4 inline-block text-brand-gold transition-colors group-hover:text-brand-pine-dark"
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase"
                        }}
                      >
                        {t(item.ctaLabel, locale)}
                      </span>
                    )}
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
