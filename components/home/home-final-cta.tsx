import Image from "next/image";
import { homeContent } from "@/content/home";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n/content";
import { ActionLink } from "@/components/shared/action-link";
import { HandDrawnLine, Reveal } from "@/components/ui";

type HomeFinalCtaProps = {
  locale: Locale;
};

export function HomeFinalCta({ locale }: HomeFinalCtaProps) {
  const finalCtaEyebrow = locale === "zh" ? "开启您的全球项目" : "Start your project";

  return (
    <section
      id="home-final-cta"
      className="relative isolate bg-brand-pine-dark pt-28 pb-28 lg:pt-36 lg:pb-36 overflow-hidden text-white"
    >
      {/* Subtle architectural background atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/products/lighting.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#112824]/95 via-[#112824]/88 to-[#112824]/80" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/70 sm:right-12 sm:top-12 lg:top-16"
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
              {finalCtaEyebrow}
            </span>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <h2
            className="mt-8 text-white max-w-[960px]"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2.35rem, 5.2vw, 4.75rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em"
            }}
          >
            {t(homeContent.finalCta.title, locale)}
          </h2>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-9 max-w-[240px]">
            <HandDrawnLine variant="wave" height={24} color="var(--brand-gold)" strokeWidth={1.6} />
          </div>
        </Reveal>

        <Reveal delay={460}>
          <p
            className="mt-9 max-w-[780px] text-white/85"
            style={{
              fontSize: "clamp(1rem, 1.55vw, 1.2rem)",
              fontWeight: 400,
              lineHeight: 1.75
            }}
          >
            {t(homeContent.finalCta.body, locale)}
          </p>
        </Reveal>

        <Reveal delay={600}>
          <div className="mt-11 flex flex-wrap gap-3">
            {homeContent.finalCta.ctas.map((cta, index) => (
              <ActionLink
                key={cta.label.en}
                href={cta.href}
                variant={index === 0 ? "primary" : index === 1 ? "secondary" : "ghost"}
                className={index === 2 ? "text-white ring-white/30 hover:bg-white/10" : ""}
                locale={locale}
              >
                {t(cta.label, locale)}
              </ActionLink>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
