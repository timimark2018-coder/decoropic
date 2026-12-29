import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { GlobalContainerCalculator } from "@/components/tools/GlobalContainerCalculator";
import { faqPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/utils/constants";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return buildMetadata({
    title: {
      en: "Global Container Volume & China Sea Transit Calculator (20GP / 40HQ)",
      zh: "全球 20GP / 40HQ 拼柜体积与华南多国港口航期计算器"
    },
    description: {
      en: "Free planning tool for importing building materials and hotel FF&E from China worldwide: estimate CBM volume, cargo weight, 20GP vs 40HQ container count and port transit times.",
      zh: "免费测算从中国佛山出口全球的建材与酒店 FF&E 拼柜体积、载重、20GP/40HQ 柜数及澳洲、中东、东南亚、西非与拉美海运航期。"
    },
    path: "/tools/container-calculator",
    locale
  });
}

const faqs = [
  {
    question: "How much usable volume and weight fit in a 20GP vs 40HQ container?",
    answer:
      "In real building-material loading, a 20GP container holds roughly 26–28 m³ (and ~21–24 tons max payload), while a 40HQ holds roughly 66–68 m³ (and ~24–26 tons max payload). Heavy porcelain tiles and stone hit weight limits first, whereas bulky kitchens, wardrobes, doors and furniture fill volume first."
  },
  {
    question: "Can I mix tiles, kitchens, sanitaryware, lighting and hotel FF&E in one container?",
    answer:
      "Yes. Decoropic consolidates mixed categories from multiple Foshan and Guangdong factories at our own warehouse, runs pre-shipment photo/video QC, and loads them into one container under a single bill of lading and itemised packing list."
  },
  {
    question: "Which global markets have the lowest import duties on Chinese building materials?",
    answer:
      "Australia (preferential 0% duty on qualifying goods under ChAFTA with a Certificate of Origin), the GCC/Middle East (~5% standard customs duty) and much of Africa are among the most tariff-friendly destinations. Always confirm your exact HS code with a licensed local customs broker."
  },
  {
    question: "Do you handle local customs clearance and installation worldwide?",
    answer:
      "Our China-side export service covers remote design/specification, factory sourcing, Foshan QC, consolidation and export paperwork worldwide; your appointed local broker and contractor handle import clearance and installation. Full turnkey delivery including on-site installation is available in Ghana."
  }
];

export default function GlobalContainerCalculatorPage() {
  const baseUrl = siteConfig.siteUrl;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Global Container Volume & China Sea Transit Calculator",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      url: `${baseUrl}/tools/container-calculator`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    },
    faqPageSchema(faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Global Container Calculator", item: `${baseUrl}/tools/container-calculator` }
      ]
    }
  ];

  return (
    <main className="bg-[#f7f3ec] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      <section className="pt-32 pb-12 lg:pt-40">
        <div className="container-wide max-w-[1040px]">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-gold">Free Worldwide Planning Tool · Foshan Export</p>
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
            Global Container Volume &amp; China Sea Transit Calculator
          </h1>
          <p className="mt-5 max-w-[780px] text-base leading-[1.8] text-brand-pine-dark/75">
            Select your destination port across Australia, the Middle East, Southeast Asia, West Africa or the Caribbean,
            add your project material categories, and instantly check total CBM, cargo weight, 20GP vs 40HQ container count
            and South China transit times.
          </p>

          <div className="mt-10">
            <GlobalContainerCalculator />
          </div>

          <p className="mt-6 border-l-2 border-brand-gold/60 pl-4 text-xs leading-[1.7] text-brand-pine-dark/60">
            Indicative planning estimates only. Final container loading plans, exact CBM/tonnage and sailing schedules are
            confirmed against your approved BOQ and packing dimensions prior to booking.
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
            <Link href="/markets/australia" className="hover:text-brand-gold">
              Australia (ChAFTA) →
            </Link>
            <Link href="/markets/middle-east" className="hover:text-brand-gold">
              Middle East (UAE &amp; Saudi) →
            </Link>
            <Link href="/markets/southeast-asia" className="hover:text-brand-gold">
              Southeast Asia →
            </Link>
            <Link href="/markets/caribbean-latin-america" className="hover:text-brand-gold">
              Latin America &amp; Caribbean →
            </Link>
            <Link href="/es/latinoamerica" className="hover:text-brand-gold">
              Latinoamérica (Español) →
            </Link>
            <Link href="/tools/tema-duty-calculator" className="hover:text-brand-gold">
              Ghana Tema Duty Calculator →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
