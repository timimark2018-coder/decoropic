import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/utils/constants";

export default function robots(): MetadataRoute.Robots {
  const aiSearchCrawlers = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "PerplexityBot",
    "Perplexity-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "Google-Extended",
    "Applebot-Extended"
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Public pages need Next.js assets for rendering. Tracking URLs also
        // need to be crawlable for crawlers to read the clean canonical URL.
        disallow: ["/admin", "/api"]
      },
      ...aiSearchCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/admin", "/api"]
      })),
      {
        userAgent: "DotBot",
        disallow: "/"
      },
      {
        userAgent: "MJ12bot",
        disallow: "/"
      }
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`
  };
}
