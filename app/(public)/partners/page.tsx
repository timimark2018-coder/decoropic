import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { partnersContent } from "@/content/partners";
import { PartnersPage } from "@/components/partners";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return buildMetadata({
    title: partnersContent.meta.title,
    description: partnersContent.meta.description,
    path: "/partners",
    locale,
    ogImage: {
      url: "/images/partners/partners-hero-panoramic.jpg",
      alt: "Decoropic Global Local Delivery Partner Program — Foshan Design, Supply & Export Empowerment for Local Contractors, Studios & Showrooms"
    }
  });
}

export default async function GlobalPartnersRoutePage() {
  const locale = await getLocale();
  return <PartnersPage locale={locale} />;
}
