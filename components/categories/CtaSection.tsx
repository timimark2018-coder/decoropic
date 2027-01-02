import Link from "next/link";
import { Reveal } from "@/components/ui";
import { buildWhatsAppHref } from "@/lib/utils/site-links";

export function CtaSection() {
  const waHref = buildWhatsAppHref();

  return (
    <section className="bg-brand-pine-dark py-24 lg:py-32">
      <div className="container-wide max-w-[800px] text-center">
        <Reveal>
          <p
            className="text-brand-gold mb-8"
            style={{ fontSize: "0.78rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700 }}
          >
            READY TO BEGIN
          </p>
        </Reveal>

        <Reveal delay={200}>
          <h2
            className="text-brand-ivory mb-8"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.1
            }}
          >
            Start your project.
          </h2>
        </Reveal>

        <Reveal delay={400}>
          <p
            className="text-brand-ivory/75 mx-auto mb-12"
            style={{ fontSize: "1.0625rem", lineHeight: 1.65, maxWidth: "600px" }}
          >
            Tell us what you&apos;re building. We curate the right Foshan factory specification, run pre-shipment QC and consolidate your container — worldwide export or full turnkey delivery in Ghana.
          </p>
        </Reveal>

        <Reveal delay={600}>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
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
            <a
              href={waHref || "/contact"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-brand-gold/70 px-7 py-4 text-center text-brand-gold transition-colors hover:bg-brand-gold/10 sm:w-auto"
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
            <Link
              href="/contact"
              className="w-full border border-brand-ivory/40 px-7 py-4 text-center text-brand-ivory transition-colors hover:bg-brand-ivory/10 sm:w-auto"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              Send Brief Form
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
