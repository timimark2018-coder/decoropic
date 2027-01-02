"use client";

import Link from "next/link";
import { CheckCircle2, Download, MessageCircle } from "lucide-react";
import type { Locale } from "@/content/types";
import { trackEvent } from "@/lib/analytics/gtag";
import { WHATSAPP_LINK } from "@/lib/constants/contact";

type InquirySuccessProps = {
  locale: Locale;
  customerName?: string;
  showResetCta?: boolean;
  onReset?: () => void;
};

const copy = {
  en: {
    title: "Thank you — we've received your project brief",
    bodyWithName: (name: string) =>
      `${name}, our Foshan project team is reviewing your inquiry and will reply within 24 hours.`,
    bodyNoName: "Our Foshan project team is reviewing your inquiry and will reply within 24 hours.",
    fastTrackNote:
      "Want an immediate reply or ready to send floor plans / site photos right now? Jump straight into WhatsApp or grab our free 14-column BOQ tracker below.",
    waCta: "Fast-Track on WhatsApp Now →",
    csvCta: "Download Free 14-Col BOQ CSV ↓",
    primaryCta: "Continue browsing",
    secondaryCta: "Submit another inquiry",
    waMessage: (name?: string) =>
      `Hi Decoropic, I just submitted my project inquiry form${name ? ` (${name})` : ""} and would like to share my drawings / fast-track a 24h Foshan FOB quote.`
  },
  zh: {
    title: "感谢提交，我们已收到您的项目需求",
    bodyWithName: (name: string) => `${name}，佛山项目团队正在评估您的信息，将在 24 小时内回复。`,
    bodyNoName: "佛山项目团队正在评估您的信息，将在 24 小时内回复。",
    fastTrackNote: "希望更快沟通或直接发送图纸与现场照片？现在即可点击 WhatsApp 直连项目组，或下载免费 14 列 BOQ 采购清单模板。",
    waCta: "立即通过 WhatsApp 加急沟通 →",
    csvCta: "免费下载 14 列 BOQ 表格 (CSV) ↓",
    primaryCta: "继续浏览",
    secondaryCta: "再提交一份",
    waMessage: (name?: string) =>
      `您好 Decoropic，我刚刚在官网提交了项目咨询表单${name ? `（${name}）` : ""}，希望发送图纸并加急对接佛山 FOB 方案。`
  }
} as const;

export function InquirySuccess({
  locale,
  customerName,
  showResetCta = false,
  onReset
}: InquirySuccessProps) {
  const c = copy[locale];
  const body = customerName ? c.bodyWithName(customerName) : c.bodyNoName;

  function handleCsvDownload() {
    trackEvent("lead_magnet_download", {
      event_category: "conversion",
      asset: "decoropic_hotel_ffe_spec_tracker_2026_csv",
      source_page: "inquiry_thank_you"
    });
  }

  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 lg:py-20 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#ae9260]/15">
        <CheckCircle2 className="h-12 w-12 text-[#ae9260]" strokeWidth={1.5} />
      </div>

      <h2
        className="mb-4 max-w-2xl text-current"
        style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(1.75rem, 3.8vw, 2.75rem)",
          fontWeight: 700,
          lineHeight: 1.15
        }}
      >
        {c.title}
      </h2>

      <p className="mb-3 max-w-xl text-current opacity-90" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
        {body}
      </p>

      <p className="mb-8 max-w-xl text-current opacity-75" style={{ fontSize: "0.925rem", lineHeight: 1.6 }}>
        {c.fastTrackNote}
      </p>

      <div className="flex w-full max-w-xl flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={WHATSAPP_LINK(c.waMessage(customerName))}
          target="_blank"
          rel="noopener noreferrer"
          data-source-page="inquiry_thank_you"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ae9260] px-7 py-3.5 text-sm font-semibold text-brand-pine-dark transition hover:bg-[#c0a36e]"
        >
          <MessageCircle size={16} aria-hidden />
          <span>{c.waCta}</span>
        </a>

        <a
          href="/downloads/decoropic-hotel-ffe-spec-tracker-2026.csv"
          download="decoropic-hotel-ffe-spec-tracker-2026.csv"
          onClick={handleCsvDownload}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-current/35 px-6 py-3.5 text-sm font-medium text-current transition hover:border-[#ae9260] hover:text-[#ae9260]"
        >
          <Download size={15} aria-hidden />
          <span>{c.csvCta}</span>
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs opacity-75">
        <Link href="/" className="underline underline-offset-4 hover:text-[#ae9260]">
          {c.primaryCta}
        </Link>

        {showResetCta && onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="underline underline-offset-4 hover:text-[#ae9260]"
          >
            {c.secondaryCta}
          </button>
        ) : null}
      </div>
    </div>
  );
}
