import type { Locale } from "@/content/types";
import { partnersContent } from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { localizePath } from "@/lib/utils/site-links";
import { breadcrumbListSchema, faqPageSchema } from "@/lib/seo/schema";
import {
  CollaborationSopFlow,
  GlobalRegionRadar,
  PartnerApplicationForm,
  PartnerCertificationFlow,
  PartnerEmpowermentStudio,
  PartnerFaqAccordion,
  PartnerPersonaDeck,
  PartnersChapterNav,
  PartnersHeroStage
} from "@/components/partners";

type Props = {
  locale: Locale;
};

export function PartnersPage({ locale }: Props) {
  const c = partnersContent;

  const faqSchemaItems = c.faqs.items.map((item) => ({
    question: t(item.question, locale),
    answer: t(item.answer, locale)
  }));

  const breadcrumbs = breadcrumbListSchema([
    { name: locale === "zh" ? "首页" : "Home", path: localizePath("/", locale) },
    {
      name:
        locale === "zh"
          ? "全球本地认证服务商计划"
          : "Global Local Delivery Partner Program",
      path: localizePath("/partners", locale)
    }
  ]);

  return (
    <div className="min-h-screen bg-[#f7f3ec]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(faqSchemaItems))
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* UNOBSTRUCTED SUNLIT PANORAMIC HERO */}
      <PartnersHeroStage locale={locale} />

      {/* MINIMAL HAIRLINE CHAPTER BAR */}
      <PartnersChapterNav locale={locale} />

      {/* 01 — GALLERY LOOKBOOK & DEAL-SCOPE BAR (IVORY) */}
      <PartnerEmpowermentStudio locale={locale} />

      {/* 02 — LIGHT FINE-LINE RADAR & TWO-COLUMN REVENUE SHEET (LINEN + WHITE) */}
      <PartnerPersonaDeck locale={locale} />

      {/* 03 — MINIMALIST 7-NODE TIMELINE & 3-COLUMN HAIRLINE SPEC (WHITE) */}
      <CollaborationSopFlow locale={locale} />

      {/* 04 — CHAMPAGNE MONOGRAPH ATLAS & REGIONAL SPEC SHEET (IVORY) */}
      <GlobalRegionRadar locale={locale} />

      {/* 05 — 30-SEC FIT CHECK & 4-STEP HAIRLINE ONBOARDING (LINEN + WHITE) */}
      <PartnerCertificationFlow locale={locale} />

      {/* 06 — CLEAN EDITORIAL APPLICATION DESK (WHITE) */}
      <PartnerApplicationForm locale={locale} />

      {/* 07 — PURE HAIRLINE Q&A (IVORY → FLOWS CLEANLY INTO SITE FOOTER) */}
      <PartnerFaqAccordion locale={locale} />
    </div>
  );
}
