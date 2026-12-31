"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  MessageCircle
} from "lucide-react";
import type { Locale } from "@/content/types";
import {
  FOSHAN_WHATSAPP_DISPLAY,
  FOSHAN_WHATSAPP_LINK,
  type PartnerPersonaId,
  partnersContent
} from "@/content/partners";
import { t } from "@/lib/i18n/content";
import { Reveal } from "@/components/ui";
import {
  appendAttributionToWhatsAppHref,
  captureUtm,
  getStoredReferrer,
  getStoredUtm
} from "@/lib/utm-tracking";
import {
  setEnhancedConversionUserData,
  trackEvent,
  trackLead
} from "@/lib/analytics/gtag";

type Props = {
  locale: Locale;
};

export function PartnerApplicationForm({ locale }: Props) {
  const { application, personas } = partnersContent;

  const [role, setRole] = useState<PartnerPersonaId>("contractor");
  const [selectedCaps, setSelectedCaps] = useState<string[]>([
    "measure",
    "millwork",
    "aftersales"
  ]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [teamScale, setTeamScale] = useState("3-10");
  const [portfolio, setPortfolio] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    captureUtm();

    const onPersona = (event: Event) => {
      const detail = (event as CustomEvent<PartnerPersonaId>).detail;
      if (
        detail === "contractor" ||
        detail === "designer" ||
        detail === "showroom"
      ) {
        setRole(detail);
      }
    };
    const onRegion = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (typeof detail === "string" && detail.trim()) {
        setLocation(detail);
      }
    };
    window.addEventListener("partners:select-persona", onPersona);
    window.addEventListener("partners:select-region", onRegion);
    return () => {
      window.removeEventListener("partners:select-persona", onPersona);
      window.removeEventListener("partners:select-region", onRegion);
    };
  }, []);

  const toggleCap = (id: string) => {
    setSelectedCaps((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const activePersonaObj =
    personas.items.find((p) => p.id === role) ?? personas.items[0];

  const capLabels = selectedCaps
    .map((id) => {
      const found = application.capabilities.find((c) => c.id === id);
      return found ? t(found.label, locale) : id;
    })
    .join(", ");

  const rawFastTrackWhatsapp = FOSHAN_WHATSAPP_LINK(
    locale === "zh"
      ? `您好 Decoropic 佛山总部，我希望申请加入全球本地认证服务商计划。身份：${activePersonaObj.shortLabel.zh}；城市：${location || "待补充"}；能力：${capLabels || "测量/安装/售后"}。`
      : `Hi Decoropic Foshan HQ, I'd like to apply for the Global Local Partner Program. Role: ${activePersonaObj.shortLabel.en}; City: ${location || "TBD"}; Capabilities: ${capLabels || "Measurement / Install / After-Sales"}.`
  );
  const fastTrackWhatsapp = appendAttributionToWhatsAppHref(
    rawFastTrackWhatsapp,
    "/partners"
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || whatsapp.trim().length < 6 || location.trim().length < 2) {
      setErrorMsg(
        locale === "zh"
          ? "请填写姓名、国家/城市以及有效的 WhatsApp 号码。"
          : "Please enter your name, city/country, and a valid WhatsApp number."
      );
      return;
    }

    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.set("name", name.trim());
      fd.set("company", company.trim() || `${activePersonaObj.title.en} Applicant`);
      fd.set("whatsapp", whatsapp.trim());
      fd.set("email", email.trim());
      fd.set("projectType", `Global Local Partner — ${activePersonaObj.title.en}`);
      fd.set("location", location.trim());
      fd.set("budget", `Team Size: ${teamScale}`);
      fd.set("sourcePage", "/partners");

      const utm = getStoredUtm();
      if (utm.utm_source) fd.set("utm_source", utm.utm_source);
      if (utm.utm_medium) fd.set("utm_medium", utm.utm_medium);
      if (utm.utm_campaign) fd.set("utm_campaign", utm.utm_campaign);
      if (utm.utm_content) fd.set("utm_content", utm.utm_content);
      if (utm.utm_term) fd.set("utm_term", utm.utm_term);
      const ref = getStoredReferrer();
      if (ref) fd.set("referrer", ref);

      const compiledNotes = [
        `[GLOBAL LOCAL PARTNER APPLICATION]`,
        `Partner Track: ${activePersonaObj.title.en}`,
        `Team Size: ${teamScale}`,
        `Selected Capabilities: ${capLabels || "None selected"}`,
        portfolio.trim() ? `Portfolio / Website: ${portfolio.trim()}` : null,
        notes.trim() ? `Notes: ${notes.trim()}` : null
      ]
        .filter(Boolean)
        .join("\n");

      fd.set("notes", compiledNotes);

      const res = await fetch("/api/contact", {
        method: "POST",
        body: fd
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setErrorMsg(
          data?.error ||
            (locale === "zh"
              ? `提交未成功，请直接通过 WhatsApp ${FOSHAN_WHATSAPP_DISPLAY} 联系佛山总部。`
              : `Could not submit right now. Please message WhatsApp ${FOSHAN_WHATSAPP_DISPLAY}.`)
        );
      } else {
        setEnhancedConversionUserData({
          email: email.trim(),
          phone: whatsapp.trim()
        });
        trackLead("partner_application_submitted", {
          partner_role: role,
          partner_location: location.trim(),
          team_scale: teamScale
        });
        setSubmitted(true);
      }
    } catch {
      setErrorMsg(
        locale === "zh"
          ? `网络异常，请通过 WhatsApp ${FOSHAN_WHATSAPP_DISPLAY} 直接联系。`
          : `Network error. Please contact WhatsApp ${FOSHAN_WHATSAPP_DISPLAY}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="partners-apply"
      className="scroll-mt-36 bg-white py-24 lg:py-32"
    >
      <div className="container-wide max-w-[1160px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 5 COLS: Clean Spacious Editorial Invitation (No Dark Green Box!) */}
          <div className="lg:col-span-5">
            <Reveal>
              <p
                className="text-brand-gold mb-3"
                style={{
                  fontSize: "0.76rem",
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase"
                }}
              >
                {t(application.eyebrow, locale)}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2
                className="text-brand-ink"
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(2rem, 3.6vw, 2.95rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em"
                }}
              >
                {t(application.title, locale)}
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-4 text-[0.96rem] leading-[1.7] text-brand-ink/70">
                {t(application.subtitle, locale)}
              </p>
            </Reveal>

            <ul className="mt-8 space-y-3.5 border-t border-brand-line pt-7">
              {application.promises[locale].map((p, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-[1.6] text-brand-ink/80"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-brand-gold" strokeWidth={2.4} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-brand-line/80 bg-[#faf8f4] p-6">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-brand-gold-deep">
                {locale === "zh" ? "更习惯直接对话？" : "Prefer Instant Chat?"}
              </p>
              <p className="mt-1 text-sm text-brand-ink/75">
                {locale === "zh"
                  ? `佛山顺德总部合作专线：${FOSHAN_WHATSAPP_DISPLAY}`
                  : `Direct Foshan HQ Partner Desk: ${FOSHAN_WHATSAPP_DISPLAY}`}
              </p>
              <a
                href={fastTrackWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("partner_whatsapp_clicked", {
                    location: "partner_form_sidebar",
                    partner_role: role
                  })
                }
                className="mt-4 inline-flex items-center gap-2 border border-brand-gold bg-white px-5 py-2.5 font-serif text-xs font-bold uppercase tracking-[0.14em] text-brand-ink transition-colors hover:bg-brand-gold"
              >
                <MessageCircle size={14} />
                <span>
                  {locale === "zh" ? "WhatsApp 快速对接" : "Message on WhatsApp"}
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT 7 COLS: Airy Warm-Ivory Framed Form */}
          <div className="rounded-2xl border border-brand-line/80 bg-[#faf8f4] p-7 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold-deep">
                  <CheckCircle2 size={26} />
                </span>
                <h3
                  className="text-brand-ink mb-2"
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.6rem",
                    fontWeight: 700
                  }}
                >
                  {locale === "zh" ? "申请已送达佛山总部" : "Application Received"}
                </h3>
                <p className="mb-6 max-w-[440px] text-sm leading-[1.7] text-brand-ink/70">
                  {locale === "zh"
                    ? "我们将在 48 小时内通过 WhatsApp 或邮件与您安排一对一视频沟通。"
                    : "Our Foshan HQ partnership lead will reach out via WhatsApp or email within 48 hours."}
                </p>
                <a
                  href={fastTrackWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-gold px-6 py-3 font-serif text-xs font-bold uppercase tracking-[0.14em] text-brand-ink transition-colors hover:bg-brand-gold-soft"
                >
                  <MessageCircle size={14} />
                  <span>
                    {locale === "zh" ? "在 WhatsApp 发送案例" : "Send Portfolio on WhatsApp"}
                  </span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Role Pills */}
                <div>
                  <label className="mb-2.5 block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-ink/75">
                    {locale === "zh" ? "团队身份 *" : "Partner Profile *"}
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {personas.items.map((p) => {
                      const active = role === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setRole(p.id)}
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                            active
                              ? "border-brand-gold bg-brand-gold text-brand-ink"
                              : "border-brand-line bg-white text-brand-ink/70 hover:border-brand-gold"
                          }`}
                        >
                          {t(p.shortLabel, locale)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Capability Chips */}
                <div>
                  <label className="mb-2.5 block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-ink/75">
                    {locale === "zh" ? "核心本地能力（多选）" : "Local Capabilities (Multi-Select)"}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {application.capabilities.map((cap) => {
                      const active = selectedCaps.includes(cap.id);
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          onClick={() => toggleCap(cap.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all ${
                            active
                              ? "border-brand-gold bg-white font-semibold text-brand-ink shadow-sm"
                              : "border-brand-line/80 bg-transparent text-brand-ink/60 hover:bg-white"
                          }`}
                        >
                          {active && <Check size={12} className="text-brand-gold-deep" strokeWidth={2.5} />}
                          <span>{t(cap.label, locale)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="partner-name"
                      className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                    >
                      {locale === "zh" ? "姓名 *" : "Full Name *"}
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-company"
                      className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                    >
                      {locale === "zh" ? "公司 / 工作室 *" : "Company / Studio *"}
                    </label>
                    <input
                      id="partner-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-location"
                      className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                    >
                      {locale === "zh" ? "国家与城市 *" : "Country & City *"}
                    </label>
                    <input
                      id="partner-location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={locale === "zh" ? "如：迪拜 / 悉尼 / 拉各斯" : "e.g. Dubai / Sydney / Lagos"}
                      className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-ink/35 focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-whatsapp"
                      className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                    >
                      {locale === "zh" ? "WhatsApp（含国码）*" : "WhatsApp (with country code) *"}
                    </label>
                    <input
                      id="partner-whatsapp"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+971 / +61 / +234 / +1..."
                      className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-ink/35 focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-email"
                      className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                    >
                      {locale === "zh" ? "电子邮箱" : "Email"}
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="partner-scale"
                      className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                    >
                      {locale === "zh" ? "团队人数" : "Team Size"}
                    </label>
                    <select
                      id="partner-scale"
                      value={teamScale}
                      onChange={(e) => setTeamScale(e.target.value)}
                      className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-gold focus:outline-none"
                    >
                      <option value="1-2">1–2</option>
                      <option value="3-10">3–10</option>
                      <option value="11-30">11–30</option>
                      <option value="30+">30+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="partner-portfolio"
                    className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                  >
                    {locale === "zh" ? "官网 / 社媒或案例链接（选填）" : "Website / Social / Portfolio Link (Optional)"}
                  </label>
                  <input
                    id="partner-portfolio"
                    type="text"
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-ink/35 focus:border-brand-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="partner-notes"
                    className="mb-1.5 block text-xs font-medium text-brand-ink/80"
                  >
                    {locale === "zh" ? "项目经验与期望赋能支持（选填）" : "Brief Note on Your Projects (Optional)"}
                  </label>
                  <textarea
                    id="partner-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-sm text-brand-ink focus:border-brand-gold focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 bg-brand-gold px-6 py-4 font-serif text-xs font-bold uppercase tracking-[0.16em] text-brand-ink transition-colors hover:bg-brand-gold-soft disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>{locale === "zh" ? "提交中..." : "Submitting..."}</span>
                    </>
                  ) : (
                    <>
                      <span>{locale === "zh" ? "提交合作申请" : "Submit Partner Application"}</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
