import { Reveal } from "@/components/ui";

type Props = {
  categoryLabel: string;
  count: string;
  archiveUrl: string;
};

export function DecolovelyBridge({ categoryLabel, count, archiveUrl }: Props) {
  return (
    <section className="bg-[#efe7d9] py-16 lg:py-20">
      <div className="container-wide max-w-[900px] text-center">
        <Reveal>
          <p
            className="text-brand-pine-dark/50 mb-6"
            style={{ fontSize: "0.78rem", letterSpacing: "0.24em", textTransform: "uppercase", fontWeight: 600 }}
          >
            PRODUCT ARCHIVE
          </p>
        </Reveal>

        <Reveal delay={150}>
          <p
            className="text-brand-pine-dark mb-8"
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: "clamp(1.125rem, 1.8vw, 1.5rem)",
              lineHeight: 1.55,
              maxWidth: "680px",
              margin: "0 auto 2rem"
            }}
          >
            Looking for more options? Explore <strong style={{ fontStyle: "normal" }}>{count}</strong> across{" "}
            {categoryLabel} in our catalog archive or test room combinations in the{" "}
            <strong style={{ fontStyle: "normal" }}>Decoropic Design Center</strong>.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="https://diy.decoropic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-gold px-7 py-4 text-brand-pine-dark transition-colors hover:bg-brand-gold/90"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.85rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              Open 3D Design Center →
            </a>
            <a
              href={archiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-brand-pine-dark/30 bg-white px-7 py-4 text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "0.85rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 700
              }}
            >
              Browse Full SKU Archive →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
