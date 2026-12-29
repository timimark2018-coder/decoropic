import type { Locale } from "@/content/types";
import { siteConfig } from "@/lib/utils/constants";

const ORG_LEGAL_NAME = "Foshan Home Style Import and Export Co., Ltd";
const ORG_ALTERNATE_NAMES = [ORG_LEGAL_NAME, "豪斯特", "Foshan Home Style"];
const ORG_TAX_ID = "91440604572379052M";
const ORG_FOUNDING_DATE = "2000";

const ORG_ADDRESS = {
  "@type": "PostalAddress" as const,
  streetAddress:
    "Room 1502, Building 1, Poly Business Center, No. 8 Wenhua South Road, Dongping New Town, Lecong Town, Shunde District",
  addressLocality: "Foshan",
  addressRegion: "Guangdong",
  postalCode: "528000",
  addressCountry: "CN"
};

// 阿克拉办公室。佛山是总部(上面的 address)，加纳是交付支点 ——
// 两个地点都登记，买家和 Google 才看得到"中国采购 + 当地落地"这个结构。
const ORG_ACCRA_LOCATION = {
  "@type": "Place" as const,
  name: "Decoropic Accra Office",
  address: {
    "@type": "PostalAddress" as const,
    streetAddress: "15 Bermudagrass Street",
    addressLocality: "Accra",
    addressCountry: "GH"
  },
  telephone: "+8613392247649"
};

// 服务范围从"仅加纳"放开到实际出口市场 —— 锁加纳会让 Google 判定为本地站。
const ORG_AREA_SERVED = [
  "Worldwide",
  "GH",
  "NG",
  "CI",
  "TG",
  "SN",
  "AE",
  "SA",
  "AU",
  "SG",
  "TH",
  "VN",
  "MX",
  "PA",
  "CR",
  "CO",
  "EC",
  "PE",
  "CL",
  "BR",
  "DO",
  "JM",
  "KE",
  "TZ",
  "ZA"
];

export function websiteSchema(locale: Locale = "en") {
  const baseUrl = siteConfig.siteUrl;
  const description =
    locale === "zh"
      ? "面向全球酒店、别墅与公寓项目的中国佛山一站式建材与 FF&E 采购出口平台，并在加纳提供全包交钥匙交付。"
      : siteConfig.description;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: siteConfig.name,
    url: baseUrl,
    description,
    publisher: { "@id": `${baseUrl}/#organization` },
    inLanguage: ["en", "es", "fr", "zh-CN"]
  };
}

export function organizationSchema(locale: Locale = "en") {
  const baseUrl = siteConfig.siteUrl;
  const description =
    locale === "zh"
      ? "Decoropic（佛山豪斯特进出口有限公司）深耕建材行业与国际贸易双领域 26 年，依托佛山及广东 1,000+ 合作工厂，为全球 30+ 国家与市场的酒店、别墅与公寓项目提供远程设计选品、佛山验货拼柜与全球出口，并在加纳提供含现场测量与施工安装的全包交钥匙交付。"
      : "Decoropic (Foshan Home Style Import & Export Co., Ltd.) brings 26 years of dual expertise in China's building-materials industry and international trade, serving overseas hotels, villas and developments across 30+ markets worldwide. We manage remote design/BOQ specification, procurement across 1,000+ Guangdong factories, pre-shipment warehouse QC, multi-category 20GP/40HQ consolidation and export paperwork globally, with full turnkey on-site installation available exclusively in Ghana.";

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: siteConfig.name,
    alternateName: ORG_ALTERNATE_NAMES,
    legalName: ORG_LEGAL_NAME,
    taxID: ORG_TAX_ID,
    foundingDate: ORG_FOUNDING_DATE,
    url: baseUrl,
    logo: `${baseUrl}/og/default.jpg`,
    description,
    email: siteConfig.contactEmail,
    address: ORG_ADDRESS,
    location: ORG_ACCRA_LOCATION,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.contactEmail,
        telephone: "+8613392247649",
        availableLanguage: ["English", "Spanish", "French", "Chinese"],
        areaServed: ORG_AREA_SERVED
      },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+8613392247649",
        availableLanguage: ["English", "Chinese"],
        areaServed: ORG_AREA_SERVED
      }
    ],
    areaServed: ORG_AREA_SERVED,
    knowsLanguage: ["en", "es", "fr", "zh"],
    knowsAbout: [
      "Hotel FF&E Procurement from China",
      "Building Materials Sourcing in Foshan",
      "Single-Batch Porcelain & Ceramic Tiles Export",
      "Commercial Hotel Sanitary Ware & Brassware",
      "Custom Kitchen Cabinets & Fitted Wardrobes",
      "Aluminium Sliding Windows & Security Doors",
      "Pre-Shipment Warehouse Quality Control & Container Consolidation",
      "Latin America & Caribbean Building Materials Export (Mexico, Colombia, Peru, Chile, Panama, Costa Rica, Ecuador, Brazil)",
      "China-LATAM FTA Building Materials Sourcing (Chile 0%, Peru, Costa Rica & Ecuador FTAs)",
      "ChAFTA Australia Building Materials Import",
      "GCC UAE & Saudi Arabia Building Materials Export",
      "Southeast Asia ACFTA Form E FF&E Sourcing",
      "Ghana Tema Port ICUMS Customs & Turnkey Fit-Out",
      "West Africa Multi-Unit Villa & Apartment Material Packages"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Project Building Materials & Hotel FF&E Packages",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hotel FF&E & Interior Finishes Sourcing from China ($4.5k–$22k+/key FOB)",
            url: `${baseUrl}/source-from-china/hotel-ff-e`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hotel Sanitary Ware & Single-Batch Matching Porcelain Tiles",
            url: `${baseUrl}/source-from-china/tiles-sanitary`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Villa & Apartment Consolidated Material Packages Worldwide",
            url: `${baseUrl}/source-from-china`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "DIY China Sourcing Assistance in Foshan (Modular M1–M6)",
            url: `${baseUrl}/source-from-china/diy-sourcing-assistance`
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ghana Full Turnkey Interior Design, Sourcing & Installation",
            url: `${baseUrl}/markets/ghana`
          }
        }
      ]
    },
    sameAs: [
      siteConfig.productCenterUrl,
      "https://diy.decoropic.com",
      "https://github.com/timimark2018-coder/decoropic-hotel-ffe-spec-tracker",
      siteConfig.facebookUrl,
      "https://www.instagram.com/decoropic"
    ]
  };
}

// ─── Landing-page schema helpers ─────────────────────────────────────────────
// Reusable builders for per-page WebPage / FAQPage / BreadcrumbList / Person.
// Inject the returned objects into a <script type="application/ld+json"> tag.

function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function webPageSchema({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
    publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
    inLanguage: "en"
  };
}

export function faqPageSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function breadcrumbListSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function personSchema() {
  const url = absoluteUrl("/lp/founder-story");

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.siteUrl}/#founder`,
    name: "Kevin Lau",
    jobTitle: "Founder",
    worksFor: { "@id": `${siteConfig.siteUrl}/#organization` },
    description:
      "Founder of Decoropic. 26 years in international building-materials trade and 20 years on the ground in Accra, Ghana.",
    knowsLanguage: ["en", "zh"],
    url,
    mainEntityOfPage: `${url}#webpage`
  };
}


// ItemList —— 品类索引页用,让 Google 看到这一页罗列的是哪些品类/产品。
export function itemListSchema(
  items: Array<{ name: string; path: string; description?: string }>,
  listName?: string
) {
  const baseUrl = siteConfig.siteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...(listName ? { name: listName } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${baseUrl}${item.path}`,
      ...(item.description ? { description: item.description } : {})
    }))
  };
}
