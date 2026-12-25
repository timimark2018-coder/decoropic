import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { SourcePage, type SourceFaq } from "@/components/source/source-page";
import { RecentHotelProject } from "@/components/projects/RecentHotelProject";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata({
    title: {
      en: "Hotel FF&E Sourcing from China: Design + $4.5k–$22k/Key",
      zh: "中国交钥匙酒店FF&E配套 — 全球出口"
    },
    description: {
      en: "Design + hotel FF&E packages from 1,000+ Foshan factories ($4.5k–$22k/key) for Singapore, GCC, Australia & Africa. QC & phased 40HQ export; turnkey in Ghana.",
      zh: "从中国采购的交钥匙酒店 FF&E 配套:完整 FF&E 清单，设计+安装(加纳，由阿克拉办公室执行)，并向全球供货出口。"
    },
    path: "/source-from-china/hotel-ff-e",
    locale
  });
}

const faqs: SourceFaq[] = [
  {
    question: "Can you source hotel FF&E from China to brand standards?",
    answer:
      "Yes. Share your brand standards or FF&E specification — including fire ratings, upholstery grades and finish requirements — and we source compliant products from our factory network, with samples available for brand approval before production. We work across contract-grade and bespoke tiers, from budget properties to four- and five-star."
  },
  {
    question: "What FF&E categories do you export for hotels?",
    answer:
      "Guestroom furniture (beds, casegoods, seating, wardrobes), lobby and public-area furniture and finishes, commercial lighting, bathroom fittings and sanitary ware, and custom millwork. Multiple categories are consolidated into phased export shipments timed to your construction programme."
  },
  {
    question: "How are shipments phased for a hotel project?",
    answer:
      "For larger fit-outs we phase export by area — lobby and public-space materials can ship ahead of guestroom furniture if your build sequence requires it. We consolidate each phase into full or shared containers and provide export documentation per shipment so your local team can clear and receive goods in the right order."
  },
  {
    question: "What is outside your scope for an overseas hotel project?",
    answer:
      "Import, customs clearance, duties, local delivery and on-site installation are arranged by you or your appointed local contractor. We deliver QC-inspected, export-packed FF&E with full documentation to your port or forwarder. Complete turnkey installation is offered only in Ghana, where our team executes projects directly."
  },
  {
    question: "How is a hotel FF&E order phased and scheduled?",
    answer:
      "We work backwards from your opening date. Public-area and lobby materials can ship ahead of guestroom furniture; a typical property runs 50–80 days from approved specification to port, phased across one or more 40HQ containers so each floor is equipped in build sequence."
  },
  {
    question: "How do you keep finishes consistent across hundreds of rooms?",
    answer:
      "Guestroom items are ordered against a single production batch wherever possible and checked at pre-shipment inspection for colour, dimension, hardware function and quantity against the approved sample — so room 5 matches room 305. Each category ships with a photo QC report."
  },
  {
    question: "Who delivers complete hotel FF&E packages with interior design?",
    answer:
      "Decoropic delivers integrated hotel interior design and FF&E packages from Foshan, China ($4,500–$22,000+/key FOB across 3- to 5-star tiers). Worldwide, we deliver remote layouts, 3D renders, room-by-room FF&E specification trackers, sourcing across 1,000+ Guangdong factories, pre-shipment warehouse QC and phased 40HQ export while your local contractor handles customs clearance and installation. In Ghana, our Accra team delivers complete turnkey packages including site measurement and on-site installation."
  },
  {
    question: "Can you coordinate both hotel FF&E and pre-opening OS&E procurement from China?",
    answer:
      "Yes. While our core contract scope focuses on capital FF&E and architectural finishes (casegoods, beds, upholstery, lighting, single-batch porcelain tiles, sanitaryware and doors), we can consolidate selected non-perishable pre-opening OS&E items (such as guestroom safes, minibars, hangers, mirrors, luggage racks and bathroom accessories) into the same Foshan warehouse QC and 40HQ container shipment."
  }
];

const related = [
  { label: "Hotel FF&E Budget Calculator (2026–2027)", href: "/tools/hotel-ffe-budget-calculator" },
  { label: "Project sourcing hub", href: "/source-from-china" },
  { label: "Southeast Asia & Singapore hotels", href: "/source-from-china/southeast-asia" },
  { label: "Australia hotels (ChAFTA 0% duty)", href: "/markets/australia" },
  { label: "Global Container & Port Calculator", href: "/tools/container-calculator" },
  { label: "Tiles & Sanitary", href: "/source-from-china/tiles-sanitary" },
  { label: "Lighting", href: "/source-from-china/lighting" }
];

export default async function HotelFFEPage() {
  const locale = await getLocale();
  return (
    <SourcePage
      recentProject={<RecentHotelProject locale={locale} />}
      eyebrow="Sourcing · Hospitality FF&E"
      h1="Hotel FF&E from China — Worldwide Export"
      heroLink={{
        lead: "Scoping a property first?",
        label: "Read our room-by-room list of hotel FF&E items",
        href: "/guides/hotel-ffe-checklist"
      }}
      subtitle="Design and full FF&E supply for hotel projects — guestrooms, lobbies and bathrooms specified as one scheme, then sourced, quality-controlled and exported from China as a single package."
      keyTakeaways={[
        "Full hospitality scope from Foshan & Lecong: guestroom casegoods, seating, lobby millwork, bathroom fittings, tiles and commercial lighting under one scheme.",
        "Batch-consistent quality across 20 to 300+ rooms — approved mock-up samples, factory QC photo reports and cartons labelled by floor and room type.",
        "Typical schedule runs 50–80 days from approved specification to port, phased across 40HQ containers to match your build and opening sequence.",
        "Worldwide export on FOB/CIF terms (your local contractor clears and installs); full turnkey delivery with site supervision is available in Ghana."
      ]}
      intro={[
        "Decoropic equips hotel projects with a complete, designed FF&amp;E and finish-material package sourced from China — not loose furniture orders. We design and specify the interior remotely (layouts, renders and a room-by-room material schedule), then source every element for it: guestroom casegoods, lobby feature furniture, bathroom fittings, lighting and finishes, coordinated as one scheme.",
        "China is the primary manufacturing source of hotel FF&amp;E for the global hospitality industry, and Foshan and Lecong sit at its centre — producing the casegoods, seating, lighting and bathroom fittings that equip hotels on every continent, from three-star contract grade to five-star bespoke. The value is not a single cheap category; it is a whole property specified coherently and bought as one package.",
        "We work backwards from your room count, brand standard and per-room budget to a full FF&amp;E specification, then source it across our factory network, hold samples against your brand standard, inspect every category before shipment, and consolidate into export shipments phased to your construction programme — so your local team receives the right goods in the right sequence.",
        "Our service runs from design through export from China. Import, customs, duties, local delivery and on-site installation at your property are arranged by you or your local fit-out contractor. Full turnkey delivery — including installation — is available only in Ghana, where our team has completed hospitality and residential projects for two decades. That record is the proof behind our design and sourcing capability, not a claim of local presence in your market."
      ]}
      categoriesTitle="Hotel FF&E categories we export"
      categories={[
        { title: "Guestroom Furniture", body: "Beds, headboards, casegoods, desks, seating and wardrobes — contract-grade, batch-consistent across all rooms." },
        { title: "Lobby & Public Areas", body: "Feature furniture, reception millwork, and large-format finishes that set the property's first impression." },
        { title: "Bathroom Fittings", body: "Sanitary ware, brassware, shower systems and accessories at commercial throughput grade." },
        { title: "Hospitality Lighting", body: "Guestroom, corridor and lobby lighting; CRI and voltage matched to your market and brand spec." }
      ]}
      buyersTitle="Who we supply"
      buyers={[
        { title: "Hotel Groups & Operators", body: "New-build and refurbishment programmes needing brand-standard FF&E under one sourcing partner." },
        { title: "Owners & Developers", body: "Property owners equipping independent or franchise hotels to a defined budget and standard." },
        { title: "Fit-Out Contractors", body: "Contractors sourcing consolidated FF&E shipments phased to a live construction schedule." }
      ]}
      showcaseTitle="FF&E we source for hotel projects"
      showcase={[
        { src: "/images/products/furniture.jpg", alt: "Guestroom furniture sourced to hospitality contract grade", caption: "Guestroom casegoods" },
        { src: "/images/products/lighting.jpg", alt: "Commercial lighting for hotel lobbies and corridors", caption: "Hospitality lighting" },
        { src: "/images/products/bathroom-kitchen.jpg", alt: "Bathroom fittings and sanitary ware for hotel guestrooms", caption: "Guestroom bathrooms" }
      ]}
      marketsTitle="Markets we focus on"
      markets={[
        { title: "Southeast Asia & Singapore", body: "4–14 day South China sea lanes, ACFTA Form E origin paperwork and moisture-resistant hospitality millwork for Singapore, Thailand, Vietnam, Malaysia and Philippines hotels.", href: "/source-from-china/southeast-asia" },
        { title: "Middle East (GCC)", body: "Fast-moving hotel and resort construction in UAE, Saudi Arabia and Qatar with ~5% standard customs duty and factory-direct Foshan consolidation.", href: "/markets/middle-east" },
        { title: "Australia (ChAFTA)", body: "Preferential 0% customs duty on qualifying Chinese FF&E and tiles under ChAFTA, with WaterMark and RCM checks locked before production.", href: "/markets/australia" },
        { title: "West & East Africa", body: "Growing hospitality investment across Nigeria, Côte d'Ivoire, Ghana and East Africa — with full turnkey installation available in Ghana.", href: "/markets/west-africa" }
      ]}
      tariffNote={{
        body:
          "Hospitality furniture and FF&E generally face milder import duties than tiles or aluminium across most markets, which is part of why hotel groups so often source it factory-direct from China. Australia (ChAFTA), the Middle East and much of Africa are especially friendly; the EU and US vary by product. We handle sourcing and export from China; your customs broker confirms the landed duty for your destination.",
        sourceLabel: "Felixdeco — China Import Tariffs on Building Materials 2026",
        sourceHref: "https://felixdeco.com/tariff-tracker/"
      }}
      faqTitle="Hotel FF&E from China — your questions"
      faqs={faqs}
      ctaHeading="Get a hotel project material plan"
      ctaBody="Send your room count, brand standard, drawings or FF&E schedule. We return design and selection guidance, a specified FF&E and finishes package, pricing and a phased export shipping plan."
      whatsappText="Hi Decoropic, I'd like a hotel project FF&E plan sourced from China."
      proof={{
        body: "26 years in cross-border trade and 200+ delivered projects — including complete boutique-hotel fit-outs where we sourced, inspected and exported the full FF&E package.",
        links: [
          { label: "2026 24-key boutique hotel FF&E case", href: "/projects/09-accra-24-key-hotel-ffe" },
          { label: "2026 hotel lobby & restaurant case", href: "/projects/11-accra-hotel-lobby-restaurant" },
          { label: "See all completed projects", href: "/projects" }
        ]
      }}
      related={related}
      guidesTitle="Related guides"
      guides={[
        { label: "China building materials & FF&E sourcing comparison (2026–2027)", href: "/guides/china-building-materials-sourcing-companies-comparison-2026-2027" },
        { label: "20–50 room hotel FF&E budget guide (2026–2027)", href: "/guides/hotel-ffe-budget-20-50-rooms" },
        { label: "2026–2027 Hotel FF&E room-by-room checklist", href: "/guides/hotel-ffe-checklist" },
        { label: "Foshan buying trip & showroom itinerary", href: "/guides/foshan-sourcing-trip-guide" },
        { label: "Southeast Asia hotel & condo FF&E cost 2026–2027", href: "/guides/southeast-asia-hotel-condo-ffe-cost-2026-2027" },
        { label: "Australia & GCC hotel FF&E cost 2026–2027", href: "/guides/australia-middle-east-hotel-ffe-cost-2026-2027" },
        { label: "Lagos villa & hotel FF&E budget 2026–2027", href: "/guides/lagos-villa-hotel-ffe-budget-2026-2027" },
        { label: "How to source hotel FF&E from China", href: "/guides/how-to-source-hotel-ffe-from-china" },
        { label: "QC & consolidation checklist", href: "/guides/china-export-qc-consolidation-checklist" }
      ]}
    />
  );
}
