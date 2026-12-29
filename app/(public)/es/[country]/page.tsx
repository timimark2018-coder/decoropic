import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/i18n/server";
import { siteConfig } from "@/lib/utils/constants";
import { breadcrumbListSchema, faqPageSchema } from "@/lib/seo/schema";
import { esHreflangCluster } from "@/lib/seo/es-pages";
import { ContentPage } from "@/components/content/content-page";
import { FfeTrackerCta } from "@/components/shared/FfeTrackerCta";
import { getContentPage, getContentSlugs } from "@/lib/content-pages/getContentPage";
import { placeholderCard } from "@/lib/placeholder-card";

// 西语拉美核心页 /es/<country>，正文在 content/es/*.md。
// 与 /markets/caribbean-latin-america 互指 hreflang(见 lib/seo/es-pages.ts)。
export const dynamicParams = false;

export async function generateStaticParams() {
  return getContentSlugs("es").map((country) => ({ country }));
}

const HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  latinoamerica: {
    src: "/projects/04-adjiringanor-family-villa/exterior.webp",
    alt: "Villa moderna equipada con materiales de construcción y acabados importados desde Foshan, China hacia Latinoamérica"
  },
  mexico: {
    src: "/projects/10-accra-pool-villa-design/dining-living.webp",
    alt: "Residencia y hotel boutique equipado con porcelanato, carpintería a medida y mobiliario FF&E exportado desde China a México"
  },
  colombia: {
    src: "/projects/ug-tropical-lounge.webp",
    alt: "Salón de hotel y proyecto residencial tropical equipado con pisos porcelánicos, ventanería de aluminio y mobiliario desde Foshan a Colombia"
  },
  peru: {
    src: "/projects/09-accra-24-key-hotel-ffe/guestroom-main.webp",
    alt: "Habitación de hotel equipada con mobiliario FF&E, iluminación y sanitarios importados desde China hacia Perú"
  },
  chile: {
    src: "/projects/11-accra-hotel-lobby-restaurant/lobby-reception.webp",
    alt: "Recepción de hotel y acabados arquitectónicos exportados desde Foshan, China hacia Chile con TLC"
  }
};

const AREA_SERVED: Record<string, object | string[]> = {
  latinoamerica: ["MX", "PA", "CR", "CO", "EC", "PE", "CL", "BR", "DO", "JM", "GT", "HN", "SV"],
  mexico: { "@type": "Country", name: "Mexico" },
  colombia: { "@type": "Country", name: "Colombia" },
  peru: { "@type": "Country", name: "Peru" },
  chile: { "@type": "Country", name: "Chile" }
};

const OG_LOCALES: Record<string, string> = {
  latinoamerica: "es_419",
  mexico: "es_MX",
  colombia: "es_CO",
  peru: "es_PE",
  chile: "es_CL"
};

async function loadPage(country: string) {
  if ((await getLocale()) !== "en") return null;
  return getContentPage("es", country);
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const page = await loadPage(country);
  if (!page) return {};
  const base = siteConfig.siteUrl;
  const url = `${base}${page.url}`;
  const languages = page.hreflangEn ? esHreflangCluster(page.hreflangEn) : null;
  const hero = HERO_IMAGES[country] ?? placeholderCard(page.url, page.primaryKeyword);
  const ogImg = hero?.src ?? "/og/default.jpg";

  return {
    title: { absolute: page.title },
    description: page.description,
    metadataBase: new URL(base),
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: siteConfig.name,
      locale: OG_LOCALES[country] ?? "es_419",
      type: "website",
      images: [
        {
          url: `${base}${ogImg}`,
          alt: hero?.alt ?? page.h1,
          type: ogImg.endsWith(".webp") ? "image/webp" : "image/jpeg"
        }
      ]
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [`${base}${ogImg}`] },
    robots: { index: true, follow: true }
  };
}

export default async function EsCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const page = await loadPage(country);
  if (!page) notFound();

  const base = siteConfig.siteUrl;
  const url = `${base}${page.url}`;
  const faqItems = page.sections.flatMap((s) => s.blocks).flatMap((b) => (b.kind === "faq" ? b.items : []));

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      description: page.description,
      serviceType: page.primaryKeyword,
      url,
      inLanguage: "es",
      areaServed: AREA_SERVED[country] ?? AREA_SERVED.latinoamerica,
      provider: { "@id": `${base}/#organization` }
    },
    {
      ...breadcrumbListSchema([
        { name: "Inicio", path: "/" },
        { name: "Latinoamérica y Caribe", path: "/markets/caribbean-latin-america" },
        { name: page.h1, path: page.url }
      ]),
      inLanguage: "es"
    },
    ...(faqItems.length ? [{ ...faqPageSchema(faqItems), inLanguage: "es" }] : [])
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      <ContentPage
        page={page}
        locale="en"
        eyebrow="Latinoamérica · Exportación desde Foshan"
        heroImage={HERO_IMAGES[country] ?? placeholderCard(page.url, page.primaryKeyword)}
        relatedLabel="Enlaces útiles"
        extraSection={
          <div className="bg-white pb-12">
            <div className="container-wide max-w-[920px]">
              <FfeTrackerCta sourcePage={page.url} variant="hotel" lang="es" />
            </div>
          </div>
        }
      />
    </>
  );
}
