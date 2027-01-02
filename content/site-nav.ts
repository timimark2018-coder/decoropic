import type { CtaLink, LocalizedText } from "@/content/types";

export const siteNavContent = {
  mainNav: [
    { label: { en: "Home", zh: "首页" }, href: "/" },
    { label: { en: "Design", zh: "设计方案" }, href: "/solutions" },
    { label: { en: "Products", zh: "产品中心" }, href: "/products" },
    { label: { en: "Projects", zh: "项目展示" }, href: "/projects" },
    { label: { en: "Markets", zh: "服务市场" }, href: "/markets" },
    { label: { en: "China Sourcing", zh: "来华采购协助" }, href: "/source-from-china/diy-sourcing-assistance" },
    { label: { en: "Local Services", zh: "本地服务" }, href: "/local-services" },
    { label: { en: "Partners", zh: "全球合作" }, href: "/partners" },
    { label: { en: "Blog", zh: "博客" }, href: "/blog" },
    { label: { en: "About", zh: "关于我们" }, href: "/about" },
    { label: { en: "Contact", zh: "联系我们" }, href: "/contact" }
  ] satisfies Array<{ label: LocalizedText; href: string }>,
  headerCta: {
    label: { en: "Start Your Project", zh: "开始您的项目" },
    href: "/contact"
  } satisfies CtaLink,
  footer: {
    tagline: {
      en: "26 years in building materials & international trade — one-stop interior solutions for global projects.",
      zh: "26 年建材行业与国际贸易双经验 —— 面向全球项目的一站式室内装饰与建材供应解决方案。"
    },
    quickLinksTitle: {
      en: "Quick Links",
      zh: "快速导航"
    },
    contactTitle: {
      en: "Contact",
      zh: "联系方式"
    },
    ctas: [
      { label: { en: "Book a Site Measurement", zh: "预约现场测量" }, href: "/contact" },
      { label: { en: "Request Design Support", zh: "咨询设计方案" }, href: "/contact" },
      { label: { en: "Talk on WhatsApp", zh: "WhatsApp联系" }, href: "WHATSAPP" }
    ] satisfies CtaLink[]
  }
};
