import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { diySourcingContent } from "@/content/diy-sourcing-assistance";
import { DiySourcingPage } from "@/components/source/diy-sourcing-page";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return buildMetadata({
    title: diySourcingContent.meta.title,
    description: diySourcingContent.meta.description,
    path: "/source-from-china/diy-sourcing-assistance",
    locale,
    ogImage: {
      url: "/images/diy-sourcing/hero-villa-salon.jpg",
      alt: "Decoropic DIY China Sourcing Assistance in Foshan — Design Detailing, Vetted Factory Matching, QC & Export Consolidation"
    }
  });
}

export default async function DiySourcingAssistancePage() {
  const locale = await getLocale();
  return <DiySourcingPage locale={locale} />;
}
