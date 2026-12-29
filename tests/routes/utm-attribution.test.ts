import { beforeEach, describe, expect, it } from "vitest";
import { appendAttributionToWhatsAppHref, getAttributionSummary } from "@/lib/utm-tracking";

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    }
  };
}

describe("lib/utm-tracking attribution helpers", () => {
  beforeEach(() => {
    const storage = createMemoryStorage();
    Object.defineProperty(globalThis, "window", {
      value: { location: { pathname: "/solutions/hotels", search: "", hostname: "www.decoropic.com" } },
      configurable: true
    });
    Object.defineProperty(globalThis, "sessionStorage", {
      value: storage,
      configurable: true
    });
  });

  it("classifies ChatGPT utm_source as ai_assistant and tags WhatsApp links once", () => {
    sessionStorage.setItem("decoropic_utm", JSON.stringify({ utm_source: "chatgpt.com" }));
    sessionStorage.setItem("decoropic_landing_page", "/solutions/hotels");

    expect(getAttributionSummary()).toEqual({ channel: "ai_assistant", label: "ChatGPT" });

    const tagged = appendAttributionToWhatsAppHref(
      "https://wa.me/8613392247649?text=Hi%20Decoropic",
      "/solutions/hotels"
    );
    expect(new URL(tagged).searchParams.get("text")).toContain("[Ref: ChatGPT | /solutions/hotels]");
    // Idempotent if clicked/called again
    expect(appendAttributionToWhatsAppHref(tagged, "/solutions/hotels")).toBe(tagged);
  });

  it("classifies Google organic referrer and shows landing -> current page path", () => {
    sessionStorage.setItem("decoropic_referrer", "https://www.google.com/search?q=hotel+ffe");
    sessionStorage.setItem("decoropic_landing_page", "/guides/hotel-ffe-checklist");

    expect(getAttributionSummary()).toEqual({ channel: "organic_search", label: "Google" });

    const tagged = appendAttributionToWhatsAppHref("https://wa.me/8613392247649", "/tools/hotel-ffe-budget-calculator");
    expect(new URL(tagged).searchParams.get("text")).toContain(
      "[Ref: Google | /guides/hotel-ffe-checklist -> /tools/hotel-ffe-budget-calculator]"
    );
  });
});
