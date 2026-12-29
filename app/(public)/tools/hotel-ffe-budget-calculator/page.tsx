import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { HotelFfeBudgetCalculator } from "@/components/tools/HotelFfeBudgetCalculator";
import { faqPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/utils/constants";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata({
    title: {
      en: "Hotel FF&E Budget & 40HQ Container Calculator (2026–2027)",
      zh: "酒店 FF&E 预算与 40HQ 拼柜计算器（2026–2027 佛山 FOB）"
    },
    description: {
      en: "Free 2026–2027 hotel FF&E cost calculator from Foshan, China: estimate 3- to 5-star per-key budgets ($4.5k–$22k/key), lobby allowance, 40HQ containers & regional duties.",
      zh: "免费测算中国佛山直采 3–5 星酒店每间房 FF&E 预算（$4.5k–$22k/间）、大堂餐厅公区、40HQ 柜数及澳洲/中东/东南亚/非洲海运与合规清单。"
    },
    path: "/tools/hotel-ffe-budget-calculator",
    locale
  });
}

const faqs = [
  {
    question: "How much does hotel FF&E cost per key from China in 2026–2027?",
    answer:
      "Indicative 2026–2027 Foshan factory-direct FOB ranges run $4,500–$7,500/key for 3-star Functional hotels, $7,500–$12,000/key for 4-star Mid-Range properties, and $12,000–$22,000+/key for 5-star Bespoke hotels — covering guestroom casegoods, seating, lighting, bathroom fittings and single-batch tiles before ocean freight and local installation."
  },
  {
    question: "How many 40HQ containers does a 30-room or 50-room hotel FF&E package require?",
    answer:
      "A typical 30-room mid-range hotel (guestrooms plus lobby/restaurant finishes and 5% attic stock) packs into roughly 3–4 × 40HQ containers (~190–230 m³), while a 50-room property typically runs 5–6 × 40HQ containers. Heavy porcelain tiles and stone slabs are weight-limited (~24 tons per container) and are often scheduled in Phase 1 ahead of bulky furniture."
  },
  {
    question: "Should lobby and restaurant FF&E be budgeted separately from guestroom per-key cost?",
    answer:
      "Yes. Always calculate Guestroom FF&E per key first so supplier quotes stay comparable, then add Public Areas (lobby reception, lounge seating, restaurant/bar and corridors — typically +15% to +25% of guestroom FF&E) to report Whole-Property FF&E per key."
  },
  {
    question: "How long does hotel FF&E procurement and shipping from Foshan take?",
    answer:
      "Plan 50–80 days from approved mock-up room and drawings to port loading (30–45 days production across casegoods, upholstery, lighting and tiles, plus 7–10 days Foshan warehouse QC and phased container loading), plus 4–14 days ocean transit to Southeast Asia, 14–25 days to Australia/Middle East, or 28–45 days to West Africa."
  },
  {
    question: "Does Decoropic handle installation and customs clearance worldwide?",
    answer:
      "Outside Ghana, Decoropic manages the China side end to end: remote design/BOQ specification, sourcing across 1,000+ Foshan factories, pre-shipment photo QC, floor-by-floor carton labelling and export documentation while your local broker and contractor handle clearance and site installation. Full turnkey delivery including on-site installation supervision is available in Ghana only."
  },
  {
    question: "Why should hotel buyers include 5% attic stock in a China FF&E order?",
    answer:
      "Porcelain tiles, engineered veneers, custom upholstery fabrics and LED drivers can drift in shade or specification between future factory runs. Ordering 5% single-batch attic stock inside the original container avoids expensive air-freight replacements and mismatched repairs after opening."
  }
];

export default function HotelFfeBudgetCalculatorPage() {
  const baseUrl = siteConfig.siteUrl;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Hotel FF&E Budget & 40HQ Container Calculator (2026–2027)",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      url: `${baseUrl}/tools/hotel-ffe-budget-calculator`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    },
    faqPageSchema(faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Hotel FF&E Sourcing", item: `${baseUrl}/source-from-china/hotel-ff-e` },
        { "@type": "ListItem", position: 3, name: "Hotel FF&E Budget Calculator", item: `${baseUrl}/tools/hotel-ffe-budget-calculator` }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-[#f7f3ec]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <section className="pb-12 pt-32 lg:pt-40">
        <div className="container-wide max-w-[1100px]">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-gold">
            Free Hospitality Planning Tool · Foshan Factory-Direct FOB
          </p>
          <h1
            className="mt-5 text-brand-pine-dark"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em"
            }}
          >
            Hotel FF&amp;E Budget &amp; 40HQ Container Calculator (2026–2027)
          </h1>
          <p className="mt-5 max-w-[780px] text-base leading-[1.8] text-brand-pine-dark/75">
            Model indicative 2026–2027 Foshan FOB budgets for 10- to 300-key hotels across 3-, 4- and 5-star tiers —
            including guestroom casegoods, matching porcelain tiles &amp; sanitaryware, public areas, 5% attic stock,
            estimated 40HQ containers and regional destination compliance.
          </p>

          <div className="mt-10">
            <HotelFfeBudgetCalculator />
          </div>

          <p className="mt-6 border-l-2 border-brand-gold/60 pl-4 text-xs leading-[1.7] text-brand-pine-dark/60">
            Indicative FOB Foshan planning estimate only — excludes ocean freight, destination customs duties/VAT/GST and
            local site installation (full turnkey installation is offered in Ghana only). Exact line-item pricing is
            confirmed against your room schedule, drawings and approved material samples.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-wide max-w-[860px]">
          <h2
            className="text-brand-pine-dark"
            style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 700 }}
          >
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-8">
            {faqs.map((f) => (
              <div key={f.question} className="border-b border-brand-pine-dark/10 pb-6 last:border-b-0">
                <h3 className="text-lg font-bold text-brand-pine-dark">{f.question}</h3>
                <p className="mt-2 text-base leading-[1.75] text-brand-pine-dark/80">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-6 border-t border-brand-pine-dark/10 pt-8 text-sm font-semibold text-brand-pine-dark">
            <Link href="/guides/hotel-ffe-checklist" className="hover:text-brand-gold">
              Hotel FF&amp;E Checklist &amp; Spec Tracker →
            </Link>
            <Link href="/guides/hotel-ffe-budget-20-50-rooms" className="hover:text-brand-gold">
              20–50 Room Worked Budget Example →
            </Link>
            <Link href="/tools/container-calculator" className="hover:text-brand-gold">
              Global Container Calculator →
            </Link>
            <Link href="/markets/caribbean-latin-america" className="hover:text-brand-gold">
              Latin America &amp; Caribbean Export →
            </Link>
            <Link href="/guides/latin-america-hotel-villa-ffe-cost-2026-2027" className="hover:text-brand-gold">
              LATAM 2026–2027 Cost Guide →
            </Link>
            <Link href="/tools/tema-duty-calculator" className="hover:text-brand-gold">
              Ghana Tema Duty Calculator →
            </Link>
            <Link href="/solutions/hotels" className="hover:text-brand-gold">
              Solutions for Hotels →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
