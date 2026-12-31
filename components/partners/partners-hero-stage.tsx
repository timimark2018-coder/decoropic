import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Locale } from "@/content/types";
import {
  FOSHAN_WHATSAPP_LINK,
  partnersContent
} from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { CountUp, Reveal } from "@/components/ui";

type Props = {
  locale: Locale;
};

export function PartnersHeroStage({ locale }: Props) {
  const c = partnersContent;
  const whatsappHref = FOSHAN_WHATSAPP_LINK(t(c.hero.whatsappMessage, locale));

  return (
    <section
      id="partners-hero"
      className="relative isolate w-full overflow-hidden bg-[#181512]"
    >
      {/* Full-viewport unobstructed panoramic luxury interior */}
      <div className="absolute inset-0 editorial-hero-zoom" aria-hidden>
        <Image
          src={c.hero.heroImage}
          alt={t(c.hero.heroImageAlt, locale)}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Warm espresso lower-third vignette ONLY — top 65% of travertine & courtyard stays sunlit & unobstructed */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#15120e]/94 via-[#15120e]/55 via-36% to-transparent" />
      </div>

      {/* Subtle gold architectural corner frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-6 h-14 w-14 border-t border-r border-brand-gold/55 sm:right-10 sm:top-10"
      />

      {/* Lower-third minimal editorial dock */}
      <div className="relative z-10 flex min-h-[84svh] lg:min-h-[88svh] flex-col justify-end pt-32 pb-8 lg:pb-10">
        <div className="container-wide max-w-[1180px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-[1.5px] w-10 shrink-0 bg-brand-gold" />
                  <span
                    className="text-brand-gold"
                    style={{
                      fontSize: "0.74rem",
                      fontWeight: 600,
                      letterSpacing: "0.26em",
                      textTransform: "uppercase"
                    }}
                  >
                    {t(c.hero.eyebrow, locale)}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <h1
                  className="mt-4 text-brand-ivory"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "clamp(2.2rem, 4.5vw, 4.1rem)",
                    fontWeight: 700,
                    lineHeight: 1.06,
                    letterSpacing: "-0.025em"
                  }}
                >
                  {t(c.hero.h1Lead, locale)}{" "}
                  <span className="font-normal italic text-brand-gold">
                    {t(c.hero.h1Accent, locale)}
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <p className="mt-3.5 max-w-[660px] text-sm leading-[1.68] text-brand-ivory/85 sm:text-base">
                  {t(c.hero.subtitle, locale)}
                </p>
              </Reveal>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Reveal delay={300}>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#partners-apply"
                    className="inline-flex items-center gap-2 bg-brand-gold px-6 py-3.5 text-brand-ink transition-colors hover:bg-brand-ivory"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "0.78rem",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      fontWeight: 700
                    }}
                  >
                    <span>{t(c.hero.primaryCta, locale)}</span>
                    <ArrowRight size={15} strokeWidth={1.8} />
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-brand-ivory/40 bg-black/25 px-5 py-3.5 text-brand-ivory backdrop-blur-md transition-colors hover:border-brand-gold hover:text-brand-gold"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "0.78rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      fontWeight: 700
                    }}
                  >
                    <MessageCircle size={15} strokeWidth={1.7} />
                    <span>{t(c.hero.secondaryCta, locale)}</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Minimal hairline proof bar */}
          <Reveal delay={400}>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-brand-ivory/20 pt-5 sm:grid-cols-4 lg:gap-8">
              {c.hero.kpis.map((stat) => (
                <div key={stat.label.en} className="flex items-baseline gap-2.5">
                  <span
                    className="text-brand-gold leading-none"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "clamp(1.35rem, 2vw, 1.75rem)",
                      fontWeight: 700
                    }}
                  >
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-[0.73rem] leading-snug tracking-wide text-brand-ivory/80">
                    {t(stat.label, locale)}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
