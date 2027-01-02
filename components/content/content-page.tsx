import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import type { ContentPage as ContentPageData } from "@/lib/content-pages/getContentPage";
import type { GuideFrontmatter } from "@/lib/guides/getGuides";
import { getProjectCards } from "@/content/project-cards";
import { localizePath } from "@/lib/utils/site-links";
import { HandDrawnLine, Reveal } from "@/components/ui";
import { RichText } from "./rich-text";

type HeroImage = {
  src: string;
  alt: string;
};

type Props = {
  page: ContentPageData;
  locale: Locale;
  eyebrow: string;
  /** 本页实际配的图。源文件的 image suggestions 多数还没有对应素材 —— 没有就不传，留空不放占位图。 */
  heroImage?: HeroImage;
  /** 页尾挂的相关指南(/markets/ghana 与 /markets/west-africa 使用)。 */
  relatedGuides?: GuideFrontmatter[];
  relatedGuidesCopy?: { eyebrow: { en: string; zh: string }; heading: { en: string; zh: string } };
  /** 正文之后、相关指南之前的附加模块(例如 <RecentHotelProject />、法语版入口) */
  extraSection?: React.ReactNode;
  /** 页尾链接区的标题，缺省 Related / 相关页面 */
  relatedLabel?: string;
};

const PROSE = "text-base leading-[1.8] text-brand-pine-dark/80";

export function ContentPage({ page, locale, eyebrow, heroImage, relatedGuides, relatedGuidesCopy, extraSection, relatedLabel }: Props) {
  const sections = page.sections;
  const cards = getProjectCards(page.projectCards);

  return (
    <>
      <section className="bg-[#f7f3ec] pt-32 pb-16 lg:pt-40">
        <div className="container-wide">
          <Reveal>
            <div className="flex items-center gap-3 text-brand-gold">
              <span className="h-[2px] w-16 bg-brand-gold" />
              <span
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase"
                }}
              >
                {eyebrow}
              </span>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <h1
              className="mt-8 max-w-[900px] text-brand-pine-dark"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(2rem, 4.4vw, 3.75rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em"
              }}
            >
              {page.h1}
            </h1>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-8 max-w-[220px]">
              <HandDrawnLine variant="wave" height={24} color="var(--brand-gold)" strokeWidth={1.4} />
            </div>
          </Reveal>

          <Reveal delay={500}>
            {/* 首段可以拆成几段(空行分隔):第一段直接回答搜索问题，其余是展开 */}
            {page.intro.split(/\n{2,}/).map((paragraph, i) => (
              <p key={i} className={`${i === 0 ? "mt-8" : "mt-5"} max-w-[820px] ${PROSE}`}>
                <RichText text={paragraph} locale={locale} />
              </p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href={localizePath("/estimator", locale)}
                className="inline-flex w-full items-center justify-center rounded-[4px] bg-brand-pine-dark px-6 py-3 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-brand-gold hover:text-brand-pine-dark sm:w-auto"
              >
                {page.group === "fr"
                  ? "Estimer mon budget (60 s) →"
                  : page.group === "es"
                    ? "Estimar mi presupuesto (60 s) →"
                    : locale === "zh"
                      ? "60 秒估算项目预算 →"
                      : "60-Second Budget Estimator →"}
              </Link>
              <Link
                href={localizePath("/source-from-china/diy-sourcing-assistance", locale)}
                className="inline-flex w-full items-center justify-center rounded-[4px] border border-brand-gold/70 bg-white px-5 py-3 text-sm font-semibold text-brand-pine-dark transition-colors hover:border-brand-gold hover:bg-brand-gold/10 sm:w-auto"
              >
                {page.group === "fr"
                  ? "Conseil achat Foshan gratuit"
                  : page.group === "es"
                    ? "Asesoría Gratuita en Foshan"
                    : locale === "zh"
                      ? "佛山免费行前采购咨询"
                      : "Free Foshan Consultation"}
              </Link>
              <a
                href={
                  page.group === "es"
                    ? "https://wa.me/8613392247649?text=Hola%20Decoropic%2C%20quisiera%20cotizar%20materiales%20de%20construcci%C3%B3n%20o%20mobiliario%20FF%26E%20desde%20Foshan%20para%20un%20proyecto%20en%20Latinoam%C3%A9rica."
                    : "https://wa.me/8613392247649"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-[4px] border border-brand-pine-dark/25 bg-white px-6 py-3 text-sm font-semibold text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold sm:w-auto"
              >
                {page.group === "fr"
                  ? "WhatsApp notre équipe"
                  : page.group === "es"
                    ? "WhatsApp Equipo de Proyectos"
                    : locale === "zh"
                      ? "WhatsApp 联系项目团队"
                      : "WhatsApp Project Team"}
              </a>
            </div>
          </Reveal>

          {heroImage && (
            <Reveal delay={660}>
              <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-[6px]">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {sections.map((section, index) => {
        const isTakeaways = /^(Key takeaways|Puntos clave)$/i.test(section.heading);
        return (
        <section
          key={section.heading}
          className={isTakeaways ? "bg-[#f7f3ec] pb-12 pt-2" : index % 2 === 0 ? "bg-white py-16 lg:py-20" : "bg-[#f7f3ec] py-16 lg:py-20"}
        >
          <div className="container-wide max-w-[920px]">
            <div className={isTakeaways ? "rounded-[6px] border-l-4 border-brand-gold bg-white p-6 shadow-sm sm:p-8" : ""}>
            <h2
              className={isTakeaways ? "text-brand-gold uppercase tracking-[0.18em]" : "text-brand-pine-dark"}
              style={isTakeaways ? {
                fontSize: "0.82rem",
                fontWeight: 700
              } : {
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em"
              }}
            >
              {section.heading}
            </h2>

            <div className={isTakeaways ? "mt-5 space-y-4" : "mt-8 space-y-6"}>
              {section.blocks.map((block, bi) => {
                if (block.kind === "paragraph") {
                  return (
                    <p key={bi} className={PROSE}>
                      <RichText text={block.text} locale={locale} />
                    </p>
                  );
                }

                if (block.kind === "bullets") {
                  return (
                    <ul key={bi} className="space-y-3">
                      {block.items.map((item, ii) => (
                        <li key={ii} className="flex gap-3">
                          <span aria-hidden className="mt-[0.6em] h-[5px] w-[5px] shrink-0 rounded-full bg-brand-gold" />
                          <span className={PROSE}>
                            <RichText text={item} locale={locale} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.kind === "steps") {
                  return (
                    <ol key={bi} className="space-y-4">
                      {block.items.map((item, ii) => (
                        <li key={ii} className="flex gap-4">
                          <span className="mt-[0.35em] shrink-0 text-xs font-bold tabular-nums text-brand-gold">
                            {String(ii + 1).padStart(2, "0")}
                          </span>
                          <span className={PROSE}>
                            <RichText text={item} locale={locale} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  );
                }

                if (block.kind === "table") {
                  return (
                    <div key={bi} className="-mx-4 overflow-x-auto px-4">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b-2 border-brand-gold/40">
                            {block.headers.map((h) => (
                              <th
                                key={h}
                                scope="col"
                                className="py-3 pr-5 align-bottom font-semibold text-brand-pine-dark"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, ri) => (
                            <tr key={ri} className="border-b border-brand-pine-dark/10">
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`py-3 pr-5 align-top leading-[1.7] ${
                                    ci === 0 ? "font-semibold text-brand-pine-dark" : "text-brand-pine-dark/80"
                                  }`}
                                >
                                  <RichText text={cell} locale={locale} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                if (block.kind === "faq") {
                  return (
                    <dl key={bi} className="space-y-6">
                      {block.items.map((item, ii) => (
                        <div key={ii} className="border-l-2 border-brand-gold/50 pl-5">
                          <dt className="font-semibold text-brand-pine-dark">{item.question}</dt>
                          <dd className={`mt-2 ${PROSE}`}>
                            <RichText text={item.answer} locale={locale} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  );
                }

                return null;
              })}

              {cards.length > 0 && /^(Recent project|Project reference)$/.test(section.heading) && (
                <ul className="grid gap-x-8 gap-y-10 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                  {cards.map((card) => (
                    <li key={card.slug}>
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px]">
                        <Image
                          src={card.img}
                          alt={card.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                          className="object-cover"
                        />
                      </div>
                      <h3
                        className="mt-4 text-brand-pine-dark"
                        style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 700, lineHeight: 1.3 }}
                      >
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-gold">
                        {card.meta}
                      </p>
                      <p className="mt-3 text-sm leading-[1.75] text-brand-pine-dark/75">{card.body}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            </div>
          </div>
        </section>
        );
      })}

      {extraSection}

      {(page.group === "markets" || page.group === "es" || page.group === "fr") && (
        <section className="border-t border-brand-gold/25 bg-[#f7f3ec] py-14 lg:py-16">
          <div className="container-wide max-w-[920px]">
            <div className="rounded-[6px] border border-brand-gold/35 bg-white p-6 shadow-[0_10px_30px_rgba(22,33,31,0.04)] sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="h-[1.5px] w-8 bg-brand-gold" />
                <p
                  className="text-brand-gold"
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase"
                  }}
                >
                  {page.group === "fr"
                    ? "Programme Partenaires Locaux · 0 $ de Frais"
                    : page.group === "es"
                      ? "Programa de Socios Locales · $0 Cuota de Franquicia"
                      : locale === "zh"
                        ? "全球本地认证服务商招募 · 零加盟费"
                        : "Certified Local Delivery Partner Program · $0 Franchise Fee"}
                </p>
              </div>
              <h2
                className="mt-3.5 text-brand-pine-dark"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(1.35rem, 2.3vw, 1.85rem)",
                  fontWeight: 700,
                  lineHeight: 1.2
                }}
              >
                {page.group === "fr"
                  ? "Entreprise d'aménagement, architecte d'intérieur ou showroom local ?"
                  : page.group === "es"
                    ? "¿Contratista de obra, estudio de arquitectura interior o showroom local?"
                    : locale === "zh"
                      ? "您是当地装修总包、室内设计工作室或建材展厅吗？"
                      : "Run a fit-out firm, interior design studio, or building showroom in this market?"}
              </h2>
              <p className="mt-3 text-sm leading-[1.75] text-brand-pine-dark/78 sm:text-[0.95rem]">
                {page.group === "fr"
                  ? "Nous appuyons vos appels d'offres villas et hôtels depuis Foshan (planches matériaux, plans CAD, boîtes d'échantillons physiques, 1 000+ usines vérifiées, contrôle qualité et conteneur groupé codé par pièce) — vous assurez le métré sur site, la pose et le suivi client, avec recommandation prioritaire sur nos projets entrants."
                  : page.group === "es"
                    ? "Respaldamos sus licitaciones de villas y hoteles desde Foshan (tableros de acabados, planos CAD, cajas de muestras físicas por courier, +1,000 fábricas verificadas, control de calidad 100 % y contenedor 40HQ codificado por habitación) — usted lidera la medición en obra, instalación y postventa, además de recibir proyectos locales referidos."
                    : locale === "zh"
                      ? "我方佛山总部为您提供谈单选材板与 CAD 深化、三档快速报价、国际直寄实体样板箱、1,000+ 源头厂八大品类集运与英文按房号贴唛；您主导当地上门测量、安装与售后，并享官网同城客户优先派单。"
                      : "Partner with our 26-year Foshan design & supply desk: we arm your bids with pre-sales finish boards, 3-tier BOQs, couriered physical sample boxes, 1,000+ vetted factories, 100% QC, and room-coded 40HQ shipping — while you lead on-site measurement, installation, and priority local client referrals."}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={localizePath(
                    `/partners?utm_source=internal&utm_medium=${page.group}_${page.slug.replace(/\//g, "_")}&utm_campaign=global_partners_2027`,
                    locale
                  )}
                  className="inline-flex items-center justify-center rounded-[4px] bg-brand-gold px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-pine-dark transition-colors hover:bg-brand-pine-dark hover:text-[#f7f3ec]"
                >
                  {page.group === "fr"
                    ? "Découvrir le programme partenaire →"
                    : page.group === "es"
                      ? "Ver programa y postular en 5 min →"
                      : locale === "zh"
                        ? "查看赋能权益并申请合作 →"
                        : "Explore Partner Program & Apply →"}
                </Link>
                <a
                  href="https://wa.me/8613392247649?text=Hi%20Decoropic%20Foshan%20HQ%2C%20I%27d%20like%20to%20discuss%20the%20Certified%20Local%20Delivery%20Partner%20Program."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-[4px] border border-brand-pine-dark/20 bg-[#f7f3ec] px-4 py-2.5 text-xs font-semibold text-brand-pine-dark transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  {page.group === "fr"
                    ? "WhatsApp Bureau Partenariats (+86 133 9224 7649)"
                    : page.group === "es"
                      ? "WhatsApp Alianzas Foshan (+86 133 9224 7649)"
                      : locale === "zh"
                        ? "WhatsApp 合作专线 (+86 133 9224 7649)"
                        : "Foshan Partnership Desk (+86 133 9224 7649)"}
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {relatedGuides && relatedGuides.length > 0 && (
        <section className="border-t border-brand-pine-dark/10 bg-[#f7f3ec] py-16 lg:py-20">
          <div className="container-wide max-w-[920px]">
            <p
              className="text-brand-gold"
              style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase" }}
            >
              {relatedGuidesCopy?.eyebrow[locale] ?? (locale === "zh" ? "相关指南" : "Guides")}
            </p>
            <h2
              className="mt-4 text-brand-pine-dark"
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.02em"
              }}
            >
              {relatedGuidesCopy?.heading[locale]}
            </h2>
            <ul className="mt-8 space-y-5">
              {relatedGuides.map((guide) => (
                <li key={guide.slug} className="border-b border-brand-pine-dark/10 pb-5">
                  <h3
                    className="text-brand-pine-dark"
                    style={{ fontFamily: "var(--serif)", fontSize: "1.15rem", fontWeight: 700, lineHeight: 1.3 }}
                  >
                    <Link
                      href={localizePath(`/guides/${guide.slug}`, locale)}
                      className="transition-colors hover:text-brand-gold"
                    >
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-[1.75] text-brand-pine-dark/75">{guide.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {page.internalLinks.length > 0 && (
        <section className="border-t border-brand-pine-dark/10 bg-white py-12">
          <div className="container-wide max-w-[920px]">
            <p className="text-brand-gold" style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase" }}>
              {relatedLabel ?? (locale === "zh" ? "相关页面" : "Related")}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {page.internalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={localizePath(link.href, locale)}
                  className="text-sm text-brand-pine underline decoration-brand-gold/50 underline-offset-2 transition-colors hover:text-brand-gold"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
