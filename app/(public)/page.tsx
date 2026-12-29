import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { HomePage } from "@/components/home/home-page";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return buildMetadata({
    description: {
      en: "26 years of dual expertise in building materials and international trade. One-stop interior design, Foshan factory sourcing, QC, container consolidation and worldwide export for global villas, hotels & developments — with full turnkey delivery in Ghana.",
      zh: "26 年建材行业与国际贸易双经验。面向全球别墅、酒店与商业项目提供中国佛山一站式室内设计、源头工厂采购、验货拼柜与全球出口，并在加纳提供全包交钥匙交付。"
    },
    path: "/",
    locale
  });
}

export default async function HomeRoute() {
  const locale = await getLocale();

  return <HomePage locale={locale} />;
}
