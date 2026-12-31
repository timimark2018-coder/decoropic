import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { siteConfig } from "@/lib/utils/constants";
import { breadcrumbListSchema, faqPageSchema } from "@/lib/seo/schema";
import { ContentPage } from "@/components/content/content-page";
import { RecentHotelProject } from "@/components/projects/RecentHotelProject";
import { FrenchVersion } from "@/components/content/french-version";
import { SpanishVersion } from "@/components/content/spanish-version";
import { FfeTrackerCta } from "@/components/shared/FfeTrackerCta";
import { placeholderCard } from "@/lib/placeholder-card";
import { getAllGuides, type GuideFrontmatter } from "@/lib/guides/getGuides";
import { getContentPage, type ContentGroup } from "./getContentPage";

// 市场页底部的指南模块。
// /markets/ghana:第 2 周 5 篇(落地成本 → Tema 清关 → 工期 → 厨房进口 → 海外业主付款)
//   + 第 3 周 5 篇(Kumasi、西部地区/Takoradi 两个区域篇，整柜拼装、灯具电气标准、远程管理装修)。
// /markets/west-africa:第 3 周全部 9 篇西非指南(按 category 取)。
const GHANA_GUIDE_SLUGS = [
  "cost-to-finish-4-bedroom-villa-accra",
  "tema-port-clearing-building-materials",
  "ghana-house-finishing-timeline",
  "import-kitchen-cabinets-china-to-ghana",
  "diaspora-building-in-ghana-pay-by-milestones",
  "kumasi-house-finishing-materials",
  "takoradi-western-region-house-finishing",
  "ship-furniture-china-to-ghana",
  "china-to-tema-shipping-cost",
  "container-consolidation-house-finishing-ghana",
  "ghana-electrical-standards-lighting-import",
  "managing-a-renovation-remotely-ghana"
];

const SEA_GUIDE_SLUGS = [
  "southeast-asia-hotel-condo-ffe-cost-2026-2027",
  "china-to-southeast-asia-project-materials",
  "hotel-ffe-rfq-template-southeast-asia",
  "villa-apartment-fit-out-materials-from-china"
];

const AUSTRALIA_GUIDE_SLUGS = [
  "australia-middle-east-hotel-ffe-cost-2026-2027",
  "china-to-australia-project-materials-chafta",
  "villa-apartment-fit-out-materials-from-china",
  "china-export-qc-consolidation-checklist"
];

const MIDDLE_EAST_GUIDE_SLUGS = [
  "australia-middle-east-hotel-ffe-cost-2026-2027",
  "china-to-middle-east-materials-sourcing",
  "china-building-materials-sourcing-companies-comparison-2026-2027",
  "hotel-ffe-budget-20-50-rooms",
  "china-export-qc-consolidation-checklist"
];

const LATAM_GUIDE_SLUGS = [
  "latin-america-hotel-villa-ffe-cost-2026-2027",
  "hotel-ffe-checklist",
  "hotel-ffe-budget-20-50-rooms",
  "villa-apartment-fit-out-materials-from-china",
  "china-building-materials-sourcing-companies-comparison-2026-2027",
  "china-export-qc-consolidation-checklist"
];

const MARKET_GUIDES: Record<string, {
  pick: (g: GuideFrontmatter) => boolean;
  order?: string[];
  copy: { eyebrow: { en: string; zh: string }; heading: { en: string; zh: string } };
}> = {
  ghana: {
    pick: (g) => GHANA_GUIDE_SLUGS.includes(g.slug),
    order: GHANA_GUIDE_SLUGS,
    copy: {
      eyebrow: { en: "Guides for Ghana", zh: "加纳指南" },
      heading: { en: "What it costs, how it clears, how long it takes", zh: "落地成本、清关、工期与采购方式" }
    }
  },
  "west-africa": {
    pick: (g) => g.category === "West Africa guides",
    copy: {
      eyebrow: { en: "Guides", zh: "指南" },
      heading: {
        en: "Importing into Nigeria, Côte d'Ivoire and Togo",
        zh: "进口到尼日利亚、科特迪瓦与多哥"
      }
    }
  },
  "southeast-asia": {
    pick: (g) => SEA_GUIDE_SLUGS.includes(g.slug),
    order: SEA_GUIDE_SLUGS,
    copy: {
      eyebrow: { en: "Guides for Southeast Asia", zh: "东南亚采购指南" },
      heading: {
        en: "2026–2027 hotel & condo budgets, RFQ templates and port checklists",
        zh: "2026–2027 酒店与公寓预算、询价模板及港口核对清单"
      }
    }
  },
  australia: {
    pick: (g) => AUSTRALIA_GUIDE_SLUGS.includes(g.slug),
    order: AUSTRALIA_GUIDE_SLUGS,
    copy: {
      eyebrow: { en: "Guides for Australia", zh: "澳大利亚采购指南" },
      heading: {
        en: "ChAFTA 0% duty rules, 2026–2027 FF&E budgets and compliance checks",
        zh: "ChAFTA 零关税规则、2026–2027 FF&E 预算与合规核对"
      }
    }
  },
  "middle-east": {
    pick: (g) => MIDDLE_EAST_GUIDE_SLUGS.includes(g.slug),
    order: MIDDLE_EAST_GUIDE_SLUGS,
    copy: {
      eyebrow: { en: "Guides for UAE & Saudi Arabia", zh: "中东（阿联酋/沙特）采购指南" },
      heading: {
        en: "GCC hotel FF&E budgets, ~5% duty rules, SABER/ESMA & Foshan consolidation",
        zh: "中东酒店 FF&E 预算、~5% 关税规则、SABER/ESMA 合规与佛山拼柜"
      }
    }
  },
  "caribbean-latin-america": {
    pick: (g) => LATAM_GUIDE_SLUGS.includes(g.slug),
    order: LATAM_GUIDE_SLUGS,
    copy: {
      eyebrow: { en: "Guides for Latin America & Caribbean", zh: "中南美与加勒比采购指南" },
      heading: {
        en: "2026–2027 hotel & villa budgets, China–LATAM FTAs, 110V/220V specs & container consolidation",
        zh: "2026–2027 中南美酒店与别墅预算、自贸协定零关税、110V/220V 电气规范与佛山拼柜"
      }
    }
  }
};

function marketGuides(slug: string) {
  const cfg = MARKET_GUIDES[slug];
  if (!cfg) return undefined;
  const list = getAllGuides().filter(cfg.pick);
  if (cfg.order) list.sort((a, b) => cfg.order!.indexOf(a.slug) - cfg.order!.indexOf(b.slug));
  return { guides: list, copy: cfg.copy };
}

const GROUP_LABEL: Record<ContentGroup, { en: string; zh: string; indexPath: string }> = {
  solutions: { en: "Solutions", zh: "解决方案", indexPath: "/solutions" },
  markets: { en: "Markets", zh: "市场", indexPath: "/markets" },
  products: { en: "Products", zh: "产品", indexPath: "/products" },
  // /fr 与 /es 页有自己的路由(app/(public)/fr/[country] 与 es/[country])，不经过 ContentRoute
  fr: { en: "West Africa", zh: "西非", indexPath: "/markets/west-africa" },
  es: { en: "Latin America & Caribbean", zh: "中南美与加勒比", indexPath: "/markets/caribbean-latin-america" }
};

// 本页实际配的图。
// 内容包给了每页 3 条 image suggestions，但 public/projects 下只有 9 张实拍图、
// 全部是加纳住宅项目 —— 只有别墅与公寓两页能对上真实画面，其余按指令留空，不放占位图。
// alt 取自内容包的建议文案。
const HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  "solutions/villas": {
    src: "/projects/01-east-legon-villa/living-room.webp",
    alt: "Villa living room finished with large-format porcelain floor tiles sourced from Foshan"
  },
  // 第 4 批:按内容包的配图建议挑现有实拍/效果图，alt 去掉画面里没有的东西
  "products/tiles-sanitary-ware-ghana": {
    src: "/projects/08-tamale-hotel-room-renovation/bathroom.webp",
    alt: "Hotel bathroom with vanity, glass shower screen and matched floor tiles"
  },
  "products/furniture-packages-ghana": {
    src: "/projects/01-east-legon-villa/living-room.webp",
    alt: "Furnished villa living room in Accra with sofa set and rug"
  },
  "solutions/apartments": {
    src: "/projects/03-airport-residential-apt/living-room.webp",
    alt: "Apartment living area fitted with porcelain tiles and aluminium sliding door from China"
  },
  "solutions/hotels": {
    src: "/projects/08-tamale-hotel-room-renovation/bedroom-entry.webp",
    alt: "Hotel guestroom with bed, headboard, desk and wardrobe supplied by a China FF&E supplier"
  },
  "solutions/restaurants": {
    src: "/projects/ug-restaurant-buffet.webp",
    alt: "Restaurant dining room and buffet island fit-out sourced from Foshan, China"
  },
  "markets/ghana": {
    src: "/projects/01-east-legon-villa/exterior.webp",
    alt: "Completed villa project in Accra, Ghana supplied with building materials from China"
  },
  "markets/ghana/diaspora": {
    src: "/projects/02-cantonments-penthouse/open-plan-living.webp",
    alt: "Finished Accra residence interior designed and supplied remotely for diaspora homeowners"
  },
  "markets/west-africa": {
    src: "/projects/ug-tropical-lounge.webp",
    alt: "Tropical hospitality lounge with porcelain flooring, aluminium windows and custom furniture from China"
  },
  "markets/middle-east": {
    src: "/projects/ug-hotel-lobby.webp",
    alt: "Double-height hotel reception lobby with crystal chandelier, marble flooring and custom millwork from Foshan"
  },
  "markets/southeast-asia": {
    src: "/projects/ug-tropical-lounge.webp",
    alt: "Resort lounge interior with humid-climate porcelain tiles, aluminium glazing and custom seating from China"
  },
  "markets/caribbean-latin-america": {
    src: "/projects/04-adjiringanor-family-villa/exterior.webp",
    alt: "Modern tropical villa finished with consolidated building materials exported from China"
  },
  "markets/australia": {
    src: "/projects/10-accra-pool-villa-design/dining-living.webp",
    alt: "Contemporary residence interior fitted with porcelain slabs, custom joinery and lighting exported from Foshan"
  }
};

export async function contentMetadata(group: ContentGroup, slug: string): Promise<Metadata> {
  const page = getContentPage(group, slug);
  if (!page) return {};
  const locale = await getLocale();
  const hero = HERO_IMAGES[`${group}/${slug}`];

  return buildMetadata({
    title: page.title,
    description: page.description,
    path: page.url,
    locale,
    ...(hero ? { ogImage: { url: hero.src, alt: hero.alt } } : {})
  });
}

export async function ContentRoute({ group, slug }: { group: ContentGroup; slug: string }) {
  const page = getContentPage(group, slug);
  if (!page) notFound();

  const locale = await getLocale();
  const baseUrl = siteConfig.siteUrl;
  const label = GROUP_LABEL[group];
  const guidesModule = group === "markets" ? marketGuides(slug) : undefined;

  // 嵌套页(例如 /markets/ghana/diaspora)在面包屑里补上父页
  const parentSlug = slug.includes("/") ? slug.split("/")[0] : null;
  const parent = parentSlug ? getContentPage(group, parentSlug) : null;
  const breadcrumb = breadcrumbListSchema([
    { name: locale === "zh" ? "首页" : "Home", path: "/" },
    { name: locale === "zh" ? label.zh : label.en, path: label.indexPath },
    ...(parent ? [{ name: parent.h1, path: parent.url }] : []),
    { name: page.h1, path: page.url }
  ]);

  // FAQPage 收录页面上实际渲染出来的问答，与正文逐字一致。
  const faqItems = page.sections
    .flatMap((s) => s.blocks)
    .flatMap((b) => (b.kind === "faq" ? b.items : []));

  const schemas: object[] = [breadcrumb];
  if (page.schema === "Service") {
    const isGhanaOnly = slug === "ghana" || slug.startsWith("ghana/") || slug.endsWith("-ghana");
    const serviceAreaServed = isGhanaOnly
      ? { "@type": "Country", name: "Ghana" }
      : slug === "australia"
        ? { "@type": "Country", name: "Australia" }
        : slug === "middle-east"
          ? ["AE", "SA", "QA"]
          : slug === "southeast-asia"
            ? ["SG", "TH", "VN", "MY", "PH"]
            : slug === "west-africa"
              ? ["GH", "NG", "CI", "TG", "SN"]
              : slug === "caribbean-latin-america"
                ? ["MX", "PA", "CR", "CO", "EC", "PE", "CL", "BR", "DO", "JM", "TT"]
                : "Worldwide";

    schemas.unshift({
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      description: page.description,
      serviceType: page.primaryKeyword,
      url: `${baseUrl}${page.url}`,
      areaServed: serviceAreaServed,
      provider: { "@id": `${baseUrl}/#organization` }
    });
  }
  if (faqItems.length > 0) {
    schemas.push(faqPageSchema(faqItems.map((i) => ({ question: i.question, answer: i.answer }))));
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <ContentPage
        page={page}
        locale={locale}
        eyebrow={locale === "zh" ? label.zh : label.en}
        heroImage={HERO_IMAGES[`${group}/${slug}`] ?? placeholderCard(page.url, page.primaryKeyword)}
        relatedGuides={guidesModule?.guides}
        relatedGuidesCopy={guidesModule?.copy}
        extraSection={
          group === "solutions" && slug === "hotels" ? (
            <>
              <div className="container-wide max-w-[1000px]">
                <FfeTrackerCta sourcePage="/solutions/hotels" variant="hotel" />
              </div>
              <RecentHotelProject locale={locale} />
            </>
          ) : group === "markets" && slug === "west-africa" ? (
            <>
              <div className="bg-white pt-4">
                <div className="container-wide max-w-[920px]">
                  <FfeTrackerCta sourcePage="/markets/west-africa" variant="hotel" />
                </div>
              </div>
              <FrenchVersion />
            </>
          ) : group === "markets" && slug === "caribbean-latin-america" ? (
            <>
              <div className="bg-white pt-4">
                <div className="container-wide max-w-[920px]">
                  <FfeTrackerCta sourcePage="/markets/caribbean-latin-america" variant="hotel" />
                </div>
              </div>
              <SpanishVersion />
            </>
          ) : group === "markets" || group === "products" || (group === "solutions" && ["villas", "apartments", "restaurants"].includes(slug)) ? (
            <div className="bg-white py-4">
              <div className="container-wide max-w-[920px]">
                <FfeTrackerCta
                  sourcePage={page.url}
                  variant={group === "markets" && ["australia", "middle-east", "southeast-asia"].includes(slug) ? "hotel" : "villa"}
                />
              </div>
            </div>
          ) : undefined
        }
      />
    </>
  );
}
