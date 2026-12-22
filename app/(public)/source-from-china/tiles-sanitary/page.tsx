import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { SourcePage, type SourceFaq } from "@/components/source/source-page";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata({
    title: {
      en: "Hotel Sanitary Ware & Matching Tiles from China — Foshan Supply",
      zh: "中国酒店卫浴 + 配套瓷砖 — 全球出口"
    },
    description: {
      en: "Sourcing hotel sanitary ware in China with single-batch matching porcelain tiles ($5.5–$21/m²): WCs, basins, brassware & 1.5×3m slabs, QC-checked in 1 container.",
      zh: "从中国采购瓷砖与卫浴 — 岩板、瓷砖、坐便、面盆、龙头,工程量供应。面向关税友好市场(澳/中东/非洲)。验货、拼柜与出口;当地进口由买方自办。"
    },
    path: "/source-from-china/tiles-sanitary",
    locale
  });
}

const faqs: SourceFaq[] = [
  {
    question: "Which sanitary ware supplier also supplies matching ceramic tiles for hotel projects?",
    answer:
      "Decoropic supplies both. We source hotel sanitary ware and the matching ceramic and porcelain tiles together in Foshan, order the tiles from a single production batch so the colour stays consistent across every room, and check both against your approved samples before they ship in one consolidated container."
  },
  {
    question: "Can one supplier cover tiles, sanitary ware and wall panels in one order?",
    answer:
      "Yes. Tiles, sanitary ware and wall panels can go on one order and one packing list. We coordinate the factories in Foshan, inspect each category before loading and consolidate them into a single shipment when the volume fits one container, or into a planned sequence of containers when it does not."
  },
  {
    question: "Which markets are best for sourcing tiles and sanitary ware from China?",
    answer:
      "Tariff-friendly markets get the most value. Australia (under the China–Australia Free Trade Agreement), the Middle East and much of Africa apply low or zero duties on Chinese tiles and sanitary ware, so China-direct pricing carries through. The EU and US impose anti-dumping and Section 301 duties on Chinese ceramic tile, which can erode or erase the saving — so buyers there should check duty first. We source from China; you decide by destination."
  },
  {
    question: "What tile and sanitary products can you export?",
    answer:
      "Tiles: large-format porcelain slab (up to 1.5×3m), ceramic and porcelain floor and wall tile, marble and engineered stone, in polished, matte, anti-slip and outdoor finishes. Sanitary ware: toilets (close-coupled and wall-hung), basins, tubs, brassware, showers and vanity units. Foshan is the centre for both, so one shipment can combine tile and sanitary under a single contract."
  },
  {
    question: "How do you keep tile batches consistent across a large order?",
    answer:
      "Tile shade and calibre drift between production batches, so we place project orders against a single batch wherever possible and verify colour and dimension against your approved sample at pre-shipment inspection. Sanitary ware is checked for finish, fitting standard and function before the container is sealed."
  },
  {
    question: "Who handles import, customs and installation?",
    answer:
      "You or your local contractor. We deliver QC-inspected, export-packed tiles and sanitary ware with documentation to your port or forwarder; import, duties, local delivery and installation are outside our scope. Full turnkey delivery, including installation, is available only in Ghana."
  },
  {
    question: "What volume and lead time should I plan for tiles and sanitary?",
    answer:
      "A project's tile and sanitary package typically runs 6–10 weeks from confirmed order to port: production 15–30 days, QC and palletising 5–10 days, and sea freight 13–35 days. We consolidate floor, wall and sanitary into one shipment, export-packed on timber pallets to survive the voyage."
  },
  {
    question: "How does sourcing hotel sanitary ware in China work for 20–300 room projects?",
    answer:
      "Share your bathroom schedule, target star tier and destination country standards (such as WaterMark/WELS for Australia, PUB for Singapore, SASO for Saudi Arabia or rough-in trap specs for Africa). We match approved factories in Foshan and Chaozhou for WCs, basins, concealed cisterns, thermostatic showers and single-batch matching ceramic/porcelain tiles, inspect glaze quality, flush hardware and colour consistency in our Foshan warehouse, and load export-crated pallets into phased 20GP/40HQ containers. Local customs clearance and installation are handled by your local contractor (full turnkey installation is available in Ghana)."
  },
  {
    question: "How do you prevent shade and calibre variation across a large tile order?",
    answer:
      "We place the project order against a single production batch and verify shade, calibre and thickness against your approved sample at pre-shipment inspection — batch drift is the single biggest cause of on-site tile problems, and it is caught before loading, not after arrival."
  }
];

const related = [
  { label: "Project sourcing hub", href: "/source-from-china" },
  { label: "Hotel FF&E", href: "/source-from-china/hotel-ff-e" },
  { label: "Australia ChAFTA 0% duty hub", href: "/markets/australia" },
  { label: "Global Container & Port Calculator", href: "/tools/container-calculator" },
  { label: "Building Materials", href: "/source-from-china/building-materials" },
  { label: "Lighting", href: "/source-from-china/lighting" }
];

export default async function TilesSanitaryPage() {
  return (
    <SourcePage
      eyebrow="Sourcing · Tiles & Sanitary Ware"
      h1="Hotel Sanitary Ware & Matching Ceramic Tiles from China"
      heroLink={{
        lead: "Building in Ghana? We also supply",
        label: "tiles and sanitary ware for projects in Ghana",
        href: "/products/tiles-sanitary-ware-ghana"
      }}
      subtitle="Porcelain slab, ceramic, toilets, basins and brassware at project volume — sourced from Foshan, quality-controlled, and exported to tariff-friendly markets worldwide."
      keyTakeaways={[
        "One Foshan supplier, one production batch, one consolidated container — hotel sanitary ware and matching ceramic/porcelain tiles ordered together so shade and calibre stay consistent across every room.",
        "Full range: large-format porcelain slabs (up to 1.5×3m), ceramic/stone tiles, wall-hung & close-coupled WCs, vanity units, brassware and shower systems.",
        "Typical lead time runs 6–10 weeks from confirmed order to port (15–30 days production, 5–10 days QC & palletising, 13–35 days sea freight).",
        "Best value into tariff-friendly markets (Australia under ChAFTA, Middle East, Africa); EU/US buyers should verify anti-dumping and Section 301 duties first."
      ]}
      intro={[
        "One supplier, one batch, one container. Decoropic sources hotel sanitary ware and the matching ceramic tiles together in Foshan, orders the tiles from a single production batch so colours match from room to room, and ships both in one consolidated container.",
        "Tiles and sanitary ware are one part of the complete project material package Decoropic designs and supplies for hotel, villa and apartment projects — specified alongside furniture, lighting and finishes so the whole interior reads as one scheme. This page covers the tile and sanitary layer; you can source it on its own, or as part of a full project package from our <a href=\"/source-from-china\" style=\"color:var(--brand-gold);text-decoration:underline;text-underline-offset:2px\">project sourcing hub</a>.",
        "Foshan is the tile and sanitary capital of the world — it produces roughly 54% of China's ceramic tile and around a quarter of global output, alongside one of the densest concentrations of sanitary-ware factories anywhere. For a project buyer, that means almost any format, finish or fitting standard can be sourced from a single region, in one consolidated shipment.",
        "Decoropic sources tiles and sanitary ware from China as an export partner. We match your technical requirements — slip rating, thickness, fitting standard, finish — to the right factory, place project orders against a single batch for colour consistency, and inspect calibre, finish and function before shipment. Tile and sanitary for one project consolidate under a single contract, export-packed to survive the sea voyage.",
        "Where these categories pay off most is a market's duty position. Under the China–Australia Free Trade Agreement, Australia applies low or zero tariffs; the Middle East and much of Africa are similarly friendly. Those are the markets where China-direct tile and sanitary pricing carries all the way through. The EU and US, by contrast, apply anti-dumping and Section 301 duties on Chinese ceramic tile — so buyers there should confirm the landed duty before committing.",
        "Our service runs the China side through to export. Import, customs, duties, local transport and installation are arranged by you or your local contractor. The one market where we deliver a complete turnkey service — including laying and fitting — is Ghana, where our team's twenty-year record stands behind the sourcing capability we offer everywhere else."
      ]}
      categoriesTitle="Tiles & sanitary we export"
      categories={[
        { title: "Porcelain Slab", body: "Large-format up to 1.5×3m for floor-to-wall continuity with minimal grout lines." },
        { title: "Ceramic & Stone", body: "Standard ceramic and porcelain, natural marble and engineered stone across finishes." },
        { title: "Sanitary Ware", body: "Close-coupled and wall-hung toilets, basins, tubs and vanity units to your fitting standard." },
        { title: "Brassware & Showers", body: "Taps, mixers, shower systems and accessories at project volume, finish-matched to spec." }
      ]}
      showcaseTitle="Tiles & sanitary we supply"
      showcase={[
        { src: "/images/products/tiles.jpg", alt: "Porcelain and ceramic floor tiles sourced from Foshan, China", caption: "Tiles & flooring" },
        { src: "/images/products/wall-hung-toilet.jpg", alt: "Wall-hung toilet and sanitary ware for project supply", caption: "Sanitary ware" },
        { src: "/images/products/porcelain-slab.jpg", alt: "Large-format porcelain slab for floor-to-wall continuity", caption: "Porcelain slab" }
      ]}
      marketsTitle="Markets we focus on"
      markets={[
        { title: "Australia", body: "Low or zero tariffs under ChAFTA make Australia the most straightforward English-language market for China-sourced tile and sanitary ware." },
        { title: "Middle East", body: "Active hotel and property construction with widespread factory-direct sourcing from China and buyer-friendly duty positions." },
        { title: "Africa", body: "Strong demand across residential and commercial projects; the region where our delivery experience runs deepest." }
      ]}
      tariffNote={{
        body:
          "Tariffs vary sharply by destination. The EU applies anti-dumping duties on Chinese ceramic tiles (reported at rates up to ~69.7%) and the US applies Section 301 duties (reported +25%, with a further forced-labour tariff proposal under review) — so China-sourced tile is often not competitive into those markets. Australia (ChAFTA), the Middle East and much of Africa apply low or zero tariffs on these goods. We handle sourcing and export from China; you decide based on your destination's duty.",
        sourceLabel: "Felixdeco — China Import Tariffs on Building Materials 2026",
        sourceHref: "https://felixdeco.com/tariff-tracker/"
      }}
      faqTitle="Tiles & sanitary ware from China — your questions"
      faqs={faqs}
      ctaHeading="Get a project material plan"
      ctaBody="Send your tile and sanitary schedule — or your whole project brief — with your destination market. We return selection guidance, a specified package, project pricing and an export shipping plan."
      whatsappText="Hi Decoropic, I'd like a project material plan including tiles and sanitary from China."
      proof={{
        body: "26 years in cross-border trade and 200+ delivered projects — villas and hotels finished with tiles and sanitaryware we selected at the factory, inspected and exported.",
        links: [
          { label: "2026 24-key hotel bathrooms & FF&E", href: "/projects/09-accra-24-key-hotel-ffe" },
          { label: "2026 pool villa slabs & interior", href: "/projects/10-accra-pool-villa-design" },
          { label: "See all completed projects", href: "/projects" }
        ]
      }}
      related={related}
      guidesTitle="Related guides"
      guides={[
        { label: "Hotel FF&E room-by-room checklist", href: "/guides/hotel-ffe-checklist" },
        { label: "20–50 room hotel FF&E budget guide", href: "/guides/hotel-ffe-budget-20-50-rooms" },
        { label: "Foshan buying trip & showroom itinerary", href: "/guides/foshan-sourcing-trip-guide" },
        { label: "Southeast Asia hotel & condo FF&E cost 2026–2027", href: "/guides/southeast-asia-hotel-condo-ffe-cost-2026-2027" },
        { label: "Australia & GCC hotel FF&E cost 2026–2027", href: "/guides/australia-middle-east-hotel-ffe-cost-2026-2027" },
        { label: "China → Australia (ChAFTA)", href: "/guides/china-to-australia-project-materials-chafta" },
        { label: "Villa & apartment fit-out package", href: "/guides/villa-apartment-fit-out-materials-from-china" },
        { label: "China tariffs (EU/US) & how to verify", href: "/guides/china-materials-tariffs-eu-us-how-to-verify" }
      ]}
    />
  );
}
