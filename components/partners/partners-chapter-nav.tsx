"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/types";

type ChapterItem = {
  id: string;
  code: string;
  label: { en: string; zh: string };
};

const CHAPTERS: ChapterItem[] = [
  { id: "partners-empowerment", code: "01", label: { en: "Empowerment", zh: "接单赋能" } },
  { id: "partners-personas", code: "02", label: { en: "Profiles", zh: "伙伴角色" } },
  { id: "partners-sop", code: "03", label: { en: "Handoff SOP", zh: "七步分工" } },
  { id: "partners-regions", code: "04", label: { en: "Markets", zh: "招募区域" } },
  { id: "partners-certification", code: "05", label: { en: "Onboarding", zh: "准入流程" } },
  { id: "partners-apply", code: "06", label: { en: "Apply", zh: "在线申请" } },
  { id: "partners-faq", code: "07", label: { en: "Q&A", zh: "常见答疑" } }
];

type Props = {
  locale: Locale;
};

export function PartnersChapterNav({ locale }: Props) {
  const [activeId, setActiveId] = useState<string>("partners-empowerment");
  const [progress, setProgress] = useState<number>(0);
  const [headerOffset, setHeaderOffset] = useState<number>(80);

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const syncOffset = () => {
      const h = Math.round(header.getBoundingClientRect().height);
      if (h > 0) setHeaderOffset(h);
    };

    syncOffset();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncOffset);
      return () => window.removeEventListener("resize", syncOffset);
    }

    const ro = new ResizeObserver(syncOffset);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5]
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="sticky z-30 border-b border-brand-line/80 bg-[#faf8f4]/95 backdrop-blur-md"
      style={{ top: `${headerOffset}px` }}
    >
      <div className="h-[1.5px] w-full bg-brand-line/40">
        <div
          className="h-full origin-left bg-brand-gold transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="container-wide flex max-w-[1180px] items-center justify-between gap-6 py-3">
        <nav
          aria-label={locale === "zh" ? "章节导航" : "Chapter navigation"}
          className="no-scrollbar flex flex-1 items-center gap-6 overflow-x-auto"
        >
          {CHAPTERS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex shrink-0 items-baseline gap-1.5 border-b-[1.5px] pb-1 text-[0.78rem] tracking-wide transition-colors ${
                  isActive
                    ? "border-brand-gold font-semibold text-brand-ink"
                    : "border-transparent text-brand-ink/55 hover:text-brand-ink"
                }`}
              >
                <span className="font-serif text-[0.7rem] text-brand-gold">
                  {item.code}
                </span>
                <span>{locale === "zh" ? item.label.zh : item.label.en}</span>
              </a>
            );
          })}
        </nav>

        <a
          href="#partners-apply"
          className="hidden shrink-0 border border-brand-gold px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-ink transition-colors hover:bg-brand-gold md:inline-block"
        >
          {locale === "zh" ? "立即申请" : "Apply"}
        </a>
      </div>
    </div>
  );
}
