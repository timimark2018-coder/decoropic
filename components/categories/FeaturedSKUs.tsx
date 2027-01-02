import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

type SKU = {
  name: string;
  spec: string;
  priceFrom: string;
  priceLow: number;
  image: string;
  detailUrl: string;
};

type Props = {
  skus: SKU[];
  categoryLabel: string;
  baseUrl: string;
  /** 区块标题，缺省 "Featured selections" */
  title?: string;
};

function ProductCard({ sku, index, baseUrl }: { sku: SKU; index: number; baseUrl: string }) {
  void index;
  void baseUrl;
  return (
    <article className="group flex flex-col rounded-lg bg-white border border-brand-line/40 overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      {/* Image container — object-contain so tall/vertical products aren't cropped.
          Outer: 4:3 bounding box + background.
          Absolute inset-16px creates the visual padding without box-sizing issues.
          Inner relative div is the fill-anchor for next/image. */}
      <div
        className="relative overflow-hidden"
        style={{
          aspectRatio: "4 / 3",
          backgroundColor: "#EFE7D9",
          borderRadius: "8px 8px 0 0"
        }}
      >
        <div className="absolute" style={{ inset: "16px" }}>
          <div className="relative w-full h-full">
            <Image
              src={sku.image}
              alt={sku.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3
          className="text-brand-pine-dark mb-2"
          style={{ fontFamily: "var(--serif)", fontSize: "1.0625rem", fontWeight: 700, lineHeight: 1.3 }}
        >
          {sku.name}
        </h3>

        <p className="text-brand-ink/55 mb-3" style={{ fontSize: "0.8125rem", lineHeight: 1.5 }}>
          {sku.spec}
        </p>

        <p
          className="text-brand-gold mb-6 flex-1"
          style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontWeight: 600 }}
        >
          From {sku.priceFrom}
        </p>

        <div className="flex flex-col gap-2">
          <a
            href={WHATSAPP_LINK(
              `Hi Decoropic, I'd like project pricing and container/MOQ details for "${sku.name}" (${sku.spec}, ref from ${sku.priceFrom}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-gold text-brand-pine-dark text-center px-4 py-3 transition-colors hover:bg-brand-gold/90"
            style={{ fontSize: "0.73rem", letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700 }}
          >
            WhatsApp Quote →
          </a>
          <Link
            href={`/contact?product=${encodeURIComponent(`${sku.name} (${sku.spec})`)}#inquiry-form-anchor`}
            className="inline-block border border-brand-pine-dark/25 text-brand-pine-dark text-center px-4 py-2.5 transition-colors hover:border-brand-gold hover:text-brand-gold"
            style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}
          >
            Add to Project Brief
          </Link>
        </div>
      </div>
    </article>
  );
}

export function FeaturedSKUs({ skus, categoryLabel, baseUrl, title }: Props) {
  const productSchemas = skus.map((sku) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: sku.name,
    description: sku.spec,
    image: sku.image,
    brand: {
      "@type": "Brand",
      name: "Decoropic"
    },
    ...(sku.priceLow > 0
      ? {
          offers: {
            "@type": "Offer",
            price: sku.priceLow,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${baseUrl}/contact?product=${encodeURIComponent(sku.name)}`
          }
        }
      : {})
  }));

  return (
    <section className="bg-[#efe7d9] py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchemas, null, 0)
        }}
      />

      <div className="container-wide max-w-[1200px]">
        <Reveal>
          <p
            className="text-brand-gold mb-4"
            style={{ fontSize: "0.78rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700 }}
          >
            {categoryLabel} · FEATURED SELECTIONS
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h2
            className="text-brand-pine-dark mb-14"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
              fontWeight: 700,
              lineHeight: 1.1
            }}
          >
            {title ?? "Featured selections"}
          </h2>
        </Reveal>

        {/* Row 1: 3 cards centred */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 mb-6">
          {skus.slice(0, 3).map((sku, i) => (
            <Reveal key={sku.name} delay={i * 80}>
              <ProductCard sku={sku} index={i} baseUrl={baseUrl} />
            </Reveal>
          ))}
        </div>
        {/* Row 2: 2 cards centred */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:max-w-[66.7%] lg:mx-auto">
          {skus.slice(3).map((sku, i) => (
            <Reveal key={sku.name} delay={(i + 3) * 80}>
              <ProductCard sku={sku} index={i + 3} baseUrl={baseUrl} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
