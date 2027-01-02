import Link from "next/link";
import { HandDrawnLine, Reveal } from "@/components/ui";
import { buildWhatsAppHref } from "@/lib/utils/site-links";

type Props = {
  eyebrow: string;
  h1: string;
  lead: string;
  /** 首屏 lead 下的一条链接(例如指向同主题的指南);可选 */
  guideLink?: { lead: string; label: string; href: string };
  /** guideLink 之后的其他首屏链接(例如指向同主题的项目页) */
  moreLinks?: Array<{ lead: string; label: string; href: string }>;
};

export function CategoryHero({ eyebrow, h1, lead, guideLink, moreLinks = [] }: Props) {
  const waHref = buildWhatsAppHref();

  return (
    <section className="bg-[#efe7d9]" style={{ paddingTop: "120px", paddingBottom: "100px" }}>
      <div className="container-wide max-w-[1100px]">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <div className="h-px max-w-[80px] flex-1 bg-brand-gold/60" />
            <p
              className="text-brand-gold whitespace-nowrap"
              style={{ fontSize: "0.78rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700 }}
            >
              {eyebrow}
            </p>
            <div className="h-px flex-1 bg-brand-gold/60" />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <h1
            className="text-brand-pine-dark mb-8"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.015em",
              maxWidth: "860px"
            }}
          >
            {h1}
          </h1>
        </Reveal>

        <Reveal delay={350}>
          <div className="mb-10 max-w-[240px]">
            <HandDrawnLine variant="wave" height={22} color="var(--brand-gold)" strokeWidth={1.5} />
          </div>
        </Reveal>

        <Reveal delay={500}>
          <p
            className="text-brand-ink/80 mb-12"
            style={{ fontSize: "clamp(1rem, 1.3vw, 1.125rem)", lineHeight: 1.7, maxWidth: "700px" }}
          >
            {lead}
          </p>
        </Reveal>

        {(guideLink || moreLinks.length > 0) && (
          <Reveal delay={580}>
            <div className="-mt-6 mb-12 space-y-2 text-sm text-brand-ink/75" style={{ maxWidth: "700px" }}>
              {[...(guideLink ? [guideLink] : []), ...moreLinks].map((link) => (
                <p key={link.href}>
                  {link.lead}{" "}
                  <Link
                    href={link.href}
                    className="font-semibold text-brand-pine underline decoration-brand-gold/60 underline-offset-2 hover:text-brand-gold"
                  >
                    {link.label}
                  </Link>
                </p>
              ))}
            </div>
          </Reveal>
        )}

        <Reveal delay={650}>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/estimator"
              className="w-full bg-brand-gold px-7 py-4 text-center text-brand-pine-dark transition-colors hover:bg-brand-gold/90 sm:w-auto"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              60-Second Budget Estimator →
            </Link>
            <Link
              href="/source-from-china/diy-sourcing-assistance"
              className="w-full bg-brand-pine-dark px-7 py-4 text-center text-brand-ivory transition-colors hover:bg-brand-pine-dark/90 sm:w-auto"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              Free Foshan Consultation
            </Link>
            <a
              href={waHref || "/contact"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-brand-pine-dark/30 bg-white px-7 py-4 text-center text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold sm:w-auto"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
