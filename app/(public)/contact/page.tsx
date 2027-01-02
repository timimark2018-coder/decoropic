import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, MessageCircle, Mail, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLocale } from "@/lib/i18n/server";
import { contactContent } from "@/content/contact";
import { t } from "@/lib/i18n/content";
import { HandDrawnLine, Reveal } from "@/components/ui";
import { ProjectInquiryForm } from "@/components/forms/project-inquiry-form";
import { FacebookIcon } from "@/components/shared/facebook-link";
import { facebookLink } from "@/lib/utils/constants";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return buildMetadata({
    title: {
      en: "Contact — Talk to Our Team",
      zh: "联系我们"
    },
    description: {
      en: "Send your project brief — location and port, property type, unit count and timing — and we will come back with a material package proposal and indicative costs.",
      zh: "我们在 WhatsApp 上 24 小时内回复。发送邮件至 service@decoropic.com 或预约电话咨询。"
    },
    path: "/contact",
    locale
  });
}

// /contact?type=... 预选项目类型。
// 只接受白名单内的值，映射到 contactContent.options.projectTypes 里的 en 名;
// 其它值一律忽略，不让 URL 参数塞进表单。
const TYPE_PARAM_MAP: Record<string, string> = {
  commercial: "Commercial",
  villa: "Villa",
  apartment: "Apartment",
  hospitality: "Hospitality",
  hotel: "Hospitality",
  office: "Office",
  mixed: "Mixed Project"
};

function resolveProjectType(value: string | string[] | undefined) {
  const v = Array.isArray(value) ? value[0] : value;
  return v ? TYPE_PARAM_MAP[v.toLowerCase()] : undefined;
}

function resolveProductPrefill(value: string | string[] | undefined, locale: "en" | "zh") {
  const raw = Array.isArray(value) ? value[0] : value;
  const clean = raw?.trim().slice(0, 160);
  if (!clean) return undefined;
  return locale === "zh" ? `意向产品 / SKU：${clean}\n` : `Interested Product / SKU: ${clean}\n`;
}

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ type?: string | string[]; product?: string | string[] }>;
}) {
  const { type, product } = await searchParams;
  const initialProjectType = resolveProjectType(type);
  const locale = await getLocale();
  const initialNotes = resolveProductPrefill(product, locale);
  const c = contactContent;

  return (
    <main className="min-h-screen">
      {/* 01 HERO */}
      <section className="relative bg-[#efe7d9] pt-32 pb-24 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute right-6 top-8 h-16 w-16 border-t border-r border-brand-gold/50 sm:right-12 sm:top-12 lg:top-16"
        />
        <div className="container-wide">
          <Reveal>
            <div className="flex items-center gap-3 text-brand-gold">
              <span className="h-[2px] w-16 bg-brand-gold" />
              <span style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" }}>
                {t(c.hero.eyebrow, locale)}
              </span>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <h1
              className="mt-8 text-brand-pine-dark max-w-[1000px]"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em"
              }}
            >
              {t(c.hero.title, locale)}
            </h1>
          </Reveal>
          <Reveal delay={440}>
            <div className="mt-10 max-w-[220px]">
              <HandDrawnLine variant="wave" height={24} color="var(--brand-gold)" strokeWidth={1.4} />
            </div>
          </Reveal>
          <Reveal delay={700}>
            <p
              className="mt-12 text-brand-gold max-w-[820px]"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.25rem, 2vw, 1.75rem)", fontStyle: "italic", lineHeight: 1.5, fontWeight: 400 }}
            >
              &quot;{t(c.hero.pullQuote, locale)}&quot;
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={c.methods.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                data-source-page="/contact-hero"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-pine-dark px-6 py-3.5 text-sm font-semibold text-brand-ivory transition-colors hover:bg-brand-gold hover:text-brand-pine-dark sm:w-auto"
              >
                <MessageCircle size={16} aria-hidden />
                <span>{locale === "zh" ? "WhatsApp 即时咨询" : "WhatsApp Project Team (+86 133 9224 7649)"}</span>
              </a>
              <a
                href="#inquiry-form-anchor"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 text-sm font-semibold text-brand-pine-dark transition-colors hover:bg-brand-gold/90 sm:w-auto"
              >
                <span>{locale === "zh" ? "直接填写项目表单 ↓" : "Jump to Project Brief Form ↓"}</span>
              </a>
              <Link
                href={locale === "zh" ? "/zh/estimator" : "/estimator"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-pine-dark/25 bg-white px-6 py-3.5 text-sm font-semibold text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold sm:w-auto"
              >
                <span>{locale === "zh" ? "60 秒预算测算 →" : "60-Second Budget Estimator →"}</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 CONTACT METHODS */}
      <section className="bg-[#f7f3ec] py-24 lg:py-32">
        <div className="container-wide">
          <Reveal>
            <p className="text-brand-gold mb-4" style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" }}>
              ━━ {t(c.methods.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={150}>
            <h2
              className="text-brand-pine-dark mb-16 max-w-[800px]"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.875rem, 4vw, 3.25rem)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {t(c.methods.title, locale)}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* WhatsApp 卡 */}
            <Reveal delay={300}>
              <Link
                href={c.methods.whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-3xl bg-white border border-brand-pine-dark/10 p-8 hover:border-brand-gold transition-colors min-h-[240px] flex flex-col"
              >
                <MessageCircle size={28} className="text-brand-gold mb-6" strokeWidth={1.5} />
                <h3
                  className="text-brand-pine-dark mb-3"
                  style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", fontWeight: 700 }}
                >
                  {t(c.methods.whatsapp.title, locale)}
                </h3>
                <p className="text-brand-pine-dark text-lg font-semibold mb-2 group-hover:text-brand-gold transition-colors">
                  {c.methods.whatsapp.value}
                </p>
                <p className="text-brand-pine-dark/65 text-sm leading-6 mt-auto">
                  {t(c.methods.whatsapp.note, locale)}
                </p>
              </Link>
            </Reveal>

            {/* Email 卡（无 href） */}
            <Reveal delay={400}>
              <div className="block rounded-3xl bg-white border border-brand-pine-dark/10 p-8 min-h-[240px] flex flex-col">
                <Mail size={28} className="text-brand-gold mb-6" strokeWidth={1.5} />
                <h3
                  className="text-brand-pine-dark mb-3"
                  style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", fontWeight: 700 }}
                >
                  {t(c.methods.email.title, locale)}
                </h3>
                <p className="text-brand-pine-dark/85 text-lg font-semibold mb-2 mt-auto">
                  {c.methods.email.value}
                </p>
              </div>
            </Reveal>

            {/* Facebook 卡 */}
            <Reveal delay={450}>
              <a
                href={facebookLink("contact")}
                target="_blank"
                rel="noopener noreferrer me"
                data-track="facebook-follow"
                data-campaign="contact"
                className="group block rounded-3xl bg-white border border-brand-pine-dark/10 p-8 hover:border-brand-gold transition-colors min-h-[240px] flex flex-col"
              >
                <FacebookIcon size={28} className="text-brand-gold mb-6" />
                <h3
                  className="text-brand-pine-dark mb-3"
                  style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", fontWeight: 700 }}
                >
                  {t(c.methods.facebook.title, locale)}
                </h3>
                <p className="text-brand-pine-dark text-lg font-semibold mb-2 group-hover:text-brand-gold transition-colors">
                  {c.methods.facebook.value}
                </p>
                <p className="text-brand-pine-dark/65 text-sm leading-6 mt-auto">
                  {t(c.methods.facebook.note, locale)}
                </p>
              </a>
            </Reveal>

            {/* Offices 卡 */}
            <Reveal delay={500}>
              <div className="block rounded-3xl bg-white border border-brand-pine-dark/10 p-8 min-h-[240px] flex flex-col">
                <MapPin size={28} className="text-brand-gold mb-6" strokeWidth={1.5} />
                <h3
                  className="text-brand-pine-dark mb-4"
                  style={{ fontFamily: "var(--serif)", fontSize: "1.5rem", fontWeight: 700 }}
                >
                  {t(c.methods.offices.title, locale)}
                </h3>
                <div className="mb-4">
                  <p className="text-brand-pine-dark font-semibold">{t(c.methods.offices.primary.location, locale)}</p>
                  <p className="text-brand-pine-dark/65 text-sm leading-6">{t(c.methods.offices.primary.role, locale)}</p>
                </div>
                <div>
                  <p className="text-brand-pine-dark font-semibold">{t(c.methods.offices.secondary.location, locale)}</p>
                  <p className="text-brand-pine-dark/65 text-sm leading-6">{t(c.methods.offices.secondary.role, locale)}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 INQUIRY FORM */}
      <section className="bg-brand-pine-dark py-24 lg:py-32 text-white">
        <div className="container-wide">
          <Reveal>
            <p className="text-brand-gold mb-4" style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" }}>
              ━━ {t(c.inquirySection.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={150}>
            <h2
              className="mb-12 max-w-[800px]"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.875rem, 4vw, 3.25rem)", fontWeight: 800, lineHeight: 1.1 }}
            >
              {t(c.inquirySection.title, locale)}
            </h2>
          </Reveal>
          <Reveal delay={400}>
            <div className="max-w-[800px]">
              <ProjectInquiryForm
                sourcePage="/contact"
                locale={locale}
                initialProjectType={initialProjectType}
                initialNotes={initialNotes}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 WHAT HAPPENS NEXT */}
      <section className="bg-[#efe7d9] py-24 lg:py-32">
        <div className="container-wide">
          <Reveal>
            <p className="text-brand-gold mb-4" style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" }}>
              ━━ {t(c.whatHappensNext.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={150}>
            <h2
              className="text-brand-pine-dark mb-16 max-w-[800px]"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.875rem, 4vw, 3.25rem)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {t(c.whatHappensNext.title, locale)}
            </h2>
          </Reveal>

          <ol className="space-y-10 max-w-[840px]">
            {c.whatHappensNext.steps.map((step, i) => (
              <Reveal key={step.number} delay={300 + i * 150}>
                <li className="flex gap-6 items-start">
                  <span
                    className="text-brand-gold flex-none"
                    style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3
                      className="text-brand-pine-dark mb-2"
                      style={{ fontFamily: "var(--serif)", fontSize: "1.375rem", fontWeight: 700, lineHeight: 1.2 }}
                    >
                      {t(step.title, locale)}
                    </h3>
                    <p className="text-brand-pine-dark/75 leading-7 max-w-[640px]">
                      {t(step.body, locale)}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 ESTIMATOR CTA */}
      <section className="bg-brand-pine-dark py-24 lg:py-32 text-white">
        <div className="container-wide">
          <Reveal>
            <p className="text-brand-gold mb-6" style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" }}>
              ━━ {t(c.estimatorCta.eyebrow, locale)}
            </p>
          </Reveal>
          <Reveal delay={150}>
            <h2
              className="mb-10 max-w-[800px]"
              style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.05 }}
            >
              {t(c.estimatorCta.title, locale)}
            </h2>
          </Reveal>
          <Reveal delay={400}>
            <Link
              href={c.estimatorCta.ctaHref}
              className="inline-flex items-center gap-3 rounded-full bg-brand-gold px-8 py-4 text-brand-pine-dark font-semibold hover:bg-brand-gold/90 transition-colors"
            >
              <span>{t(c.estimatorCta.ctaLabel, locale)}</span>
              <ChevronRight size={18} />
            </Link>
          </Reveal>
          <Reveal delay={520}>
            <Link
              href="/lp/villa-renovation-quote"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-gold underline-offset-4 hover:underline"
            >
              <span>{locale === "zh" ? "或试试别墅装修预算落地页" : "Or try our villa renovation budget page"}</span>
              <ChevronRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
