"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/types";
import { localizePath } from "@/lib/utils/site-links";

type ChapterItem = {
  id: string;
  code: string;
  label: { en: string; zh: string };
};

const CHAPTERS: ChapterItem[] = [
  { id: "diy-lab", code: "01", label: { en: "Before / After", zh: "实景对比" } },
  { id: "diy-matrix", code: "02", label: { en: "Route Matrix", zh: "模式对比" } },
  { id: "diy-modules", code: "03", label: { en: "M1–M6 Builder", zh: "模块组合" } },
  { id: "diy-journey", code: "04", label: { en: "5-Day Map", zh: "5天路线图" } },
  { id: "diy-container", code: "05", label: { en: "40HQ Anatomy", zh: "40HQ配柜" } },
  { id: "diy-boundary", code: "06", label: { en: "Scope & Start", zh: "权责与启动" } },
  { id: "diy-faq", code: "07", label: { en: "FAQ", zh: "核心答疑" } }
];

type Props = {
  locale: Locale;
};

export function DiyChapterNav({ locale }: Props) {
  const [activeId, setActiveId] = useState<string>("diy-lab");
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
      className="sticky z-30 border-b border-brand-gold/25 bg-[#f7f3ec]/95 backdrop-blur-md"
      style={{ top: `${headerOffset}px` }}
    >
      {/* Live Scroll-Progress Hairline */}
      <div className="h-[2px] w-full bg-brand-pine-dark/10">
        <div
          className="h-full origin-left bg-brand-gold transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="container-wide flex items-center justify-between gap-4 py-2.5">
        <nav
          aria-label={locale === "zh" ? "页面章节导航" : "Page chapter navigation"}
          className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5"
        >
          {CHAPTERS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-brand-pine-dark text-brand-ivory shadow-sm"
                    : "text-brand-pine-dark/70 hover:bg-brand-gold/15 hover:text-brand-pine-dark"
                }`}
              >
                <span
                  className={`font-serif text-[0.68rem] font-bold ${
                    isActive ? "text-brand-gold" : "text-brand-gold/80"
                  }`}
                >
                  {item.code}
                </span>
                <span>{locale === "zh" ? item.label.zh : item.label.en}</span>
              </a>
            );
          })}
        </nav>

        <Link
          href={localizePath("/contact", locale)}
          className="hidden shrink-0 items-center gap-1.5 rounded-full bg-brand-gold px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-brand-pine-dark transition-colors hover:bg-brand-pine-dark hover:text-brand-ivory md:inline-flex"
        >
          <span>{locale === "zh" ? "免费评估" : "Free Review"}</span>
          <ArrowRight size={13} strokeWidth={2.2} />
        </Link>
      </div>
    </div>
  );
}
