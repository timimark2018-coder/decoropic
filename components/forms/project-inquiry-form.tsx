"use client";

import { type FormEvent, useEffect, useState } from "react";
import type { Locale } from "@/content/types";
import { trackEvent, trackLead } from "@/lib/analytics/gtag";
import { pixelTrack } from "@/lib/analytics/meta-pixel";
import {
  captureUtm,
  getAttributionSummary,
  getStoredLandingPage,
  getStoredReferrer,
  getStoredUtm
} from "@/lib/utm-tracking";
import { readSubmissionError } from "@/lib/forms/submission-feedback";
import { t } from "@/lib/i18n/content";
import { contactContent } from "@/content/contact";
import { InquirySuccess } from "./inquiry-success";

type ProjectInquiryFormProps = {
  sourcePage: string;
  locale: Locale;
  /** 由 /contact?type=... 预选项目类型(值取 contactContent.options.projectTypes 的 en 名)。 */
  initialProjectType?: string;
  /** 由 /contact?product=... 预填意向产品或 SKU。 */
  initialNotes?: string;
};

const copy = {
  en: {
    sending: "Sending...",
    success: "Your inquiry has been received. We will review it and follow up with the right next step.",
    retry: "Please review the highlighted fields and try again.",
    fail: "We could not submit your inquiry right now. Please try again in a moment.",
    // 服务端两条留档通路都失败时用这条 —— 必须给出可立即改用的联系方式，
    // 否则访客只会以为是网络问题而默默离开。
    notCaptured:
      "We could not record your inquiry just now. Please message us on WhatsApp +86 133 9224 7649 or email service@decoropic.com — we will pick it up straight away.",
    submitting: "Submitting..."
  },
  zh: {
    sending: "提交中...",
    success: "我们已收到您的咨询，会尽快评估并与您沟通下一步。",
    retry: "请检查高亮字段后重新提交。",
    fail: "暂时无法提交，请稍后再试。",
    notCaptured:
      "您的咨询暂时未能记录。请通过 WhatsApp +86 133 9224 7649 或邮件 service@decoropic.com 联系我们，我们会立即跟进。",
    submitting: "提交中..."
  }
} as const;

export function ProjectInquiryForm({ sourcePage, locale, initialProjectType, initialNotes }: ProjectInquiryFormProps) {
  const [status, setStatus] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | undefined>(undefined);

  useEffect(() => {
    captureUtm();
  }, []);

  function inputClass(name: string) {
    return `rounded-[1.35rem] border px-4 py-3 text-sm ${
      fieldErrors[name] ? "border-rose-300 bg-rose-50 text-brand-ink" : "border-brand-line bg-white text-brand-ink"
    }`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setFieldErrors({});
    setStatus(copy[locale].sending);
    const formData = new FormData(form);
    formData.append("sourcePage", sourcePage);

    captureUtm();
    const utm = getStoredUtm();
    const attribution = getAttributionSummary();
    const referrer = getStoredReferrer();
    const landingPage = getStoredLandingPage();

    formData.append("utm_source", utm.utm_source || attribution.label);
    if (utm.utm_medium) formData.append("utm_medium", utm.utm_medium);
    else formData.append("utm_medium", attribution.channel);
    if (utm.utm_campaign) formData.append("utm_campaign", utm.utm_campaign);
    if (utm.utm_content) formData.append("utm_content", utm.utm_content);
    if (utm.utm_term) formData.append("utm_term", utm.utm_term);
    if (referrer || landingPage) {
      formData.append("referrer", [referrer, landingPage ? `landing:${landingPage}` : ""].filter(Boolean).join(" | "));
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        trackLead("contact_inquiry_submit", {
          source_page: sourcePage,
          project_type: String(formData.get("projectType") || "")
        });
        trackEvent("form_submit", { form_name: "contact", source_page: sourcePage });
        pixelTrack("Lead", { source_page: sourcePage });
        const nameValue = String(formData.get("name") || "") || undefined;
        setStatus(copy[locale].success);
        form.reset();
        setSubmittedName(nameValue);
        setIsSubmitted(true);
        setTimeout(() => {
          document.querySelector("#inquiry-form-anchor")?.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return;
      }

      // 502 + code=lead_not_captured:服务端明确告知这条询盘没能留档。
      // 用本地化文案覆盖服务端那句英文,并且不上报转化。
      if (response.status === 502) {
        setFieldErrors({});
        setStatus(copy[locale].notCaptured);
        return;
      }

      const error = await readSubmissionError(response, copy[locale].retry);
      setFieldErrors(error.fieldErrors);
      setStatus(error.message);
    } catch {
      setStatus(copy[locale].fail);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <div id="inquiry-form-anchor">
        <InquirySuccess locale={locale} customerName={submittedName} showResetCta={false} />
      </div>
    );
  }

  return (
    <form id="inquiry-form-anchor" onSubmit={handleSubmit} className="card-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow-label">{t(contactContent.form.title, locale)}</p>
        <span className="rounded-full bg-brand-gold/15 px-3 py-1 text-[11px] font-semibold text-brand-pine-dark">
          {locale === "zh" ? "24 小时内回复佛山 FOB 方案" : "24-hour Foshan FOB reply"}
        </span>
      </div>
      <div className="mt-6 grid gap-4">
        <input name="name" placeholder={t(contactContent.form.fields.name, locale)} className={inputClass("name")} required />
        <input
          name="company"
          placeholder={
            locale === "zh"
              ? `${t(contactContent.form.fields.company, locale)}（个人业主可选填）`
              : `${t(contactContent.form.fields.company, locale)} (optional for private owners)`
          }
          className={inputClass("company")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="whatsapp" type="tel" minLength={6} placeholder={t(contactContent.form.fields.whatsapp, locale)} className={inputClass("whatsapp")} required />
          <input name="email" type="email" placeholder={t(contactContent.form.fields.email, locale)} className={inputClass("email")} required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <select
            name="projectType"
            className={inputClass("projectType")}
            defaultValue={initialProjectType ?? ""}
            required
          >
            <option value="" disabled>
              {t(contactContent.form.fields.projectType, locale)}
            </option>
            {contactContent.options.projectTypes.map((option) => (
              <option key={option.en} value={option.en}>
                {t(option, locale)}
              </option>
            ))}
          </select>
          <input name="location" placeholder={t(contactContent.form.fields.location, locale)} className={inputClass("location")} required />
        </div>
        <textarea
          name="notes"
          rows={4}
          defaultValue={initialNotes}
          placeholder={t(contactContent.form.fields.notes, locale)}
          className={inputClass("notes")}
        />
        <label className="rounded-[1.35rem] border border-dashed border-brand-line bg-brand-mist/35 px-4 py-4 text-sm text-slate-600">
          <span className="mb-2 block font-medium text-brand-ink">{t(contactContent.form.fields.upload, locale)}</span>
          <input name="files" type="file" className="block w-full text-sm" multiple />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-brand-pine px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-pine-dark disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1"
        >
          {isSubmitting ? copy[locale].submitting : t(contactContent.form.submitLabel, locale)}
        </button>
        <a
          href="https://wa.me/8613392247649?text=Hi%20Decoropic%2C%20I%20would%20like%20a%2024-hour%20Foshan%20FOB%20material%20quote%20for%20my%20project."
          target="_blank"
          rel="noopener noreferrer"
          data-source-page={`form-fallback:${sourcePage}`}
          className="inline-flex w-full items-center justify-center rounded-full border border-brand-pine/30 bg-white px-5 py-3.5 text-sm font-semibold text-brand-pine transition-colors hover:border-brand-gold hover:text-brand-gold sm:w-auto"
        >
          {locale === "zh" ? "改用 WhatsApp 直接聊" : "Or Chat on WhatsApp →"}
        </a>
      </div>
      {Object.keys(fieldErrors).length ? (
        <ul className="mt-4 rounded-[1.2rem] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {Object.entries(fieldErrors).map(([field, message]) => (
            <li key={field}>{message}</li>
          ))}
        </ul>
      ) : null}
      {status ? (
        <p className={`mt-4 text-sm ${Object.keys(fieldErrors).length ? "text-rose-700" : "text-current opacity-80"}`} aria-live="polite">
          {status}
        </p>
      ) : null}
    </form>
  );
}
