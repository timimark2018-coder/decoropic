import type { EstimatorResult } from "@/types/estimator";

/**
 * Strip line-by-line USD amounts from public API responses so competitors cannot
 * inspect DevTools network payloads to reverse-engineer category unit rates.
 * Full itemized dollar breakdown is sent ONLY to Decoropic's internal sales email
 * for manual review and approval before sending to the customer.
 */
export function sanitizePublicEstimatorResult(result: EstimatorResult): EstimatorResult {
  return {
    ...result,
    // Keep total FOB range, container plan, logistics, budget-fit & percentage structure;
    // redact exact per-category USD amounts and internal lead score signals from public JSON.
    allocations: result.allocations.map((alloc) => ({
      ...alloc,
      amount: 0,
      minAmount: 0,
      maxAmount: 0
    })),
    leadScore: {
      grade: result.leadScore.grade,
      score: 0,
      reasons: [],
      suggestedOpenerEn: ""
    }
  };
}

// Lightweight in-memory sliding-window rate limiter to deter automated formula scraping
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 45;
const ipHits = new Map<string, number[]>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "local";
}

export function checkPreviewRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  // Never rate-limit automated local test runner requests with no IP header
  if (ip === "local") return { allowed: true };

  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(30, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    ipHits.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipHits.set(ip, recent);

  // Prevent unbounded memory growth
  if (ipHits.size > 2000) {
    for (const [key, timestamps] of ipHits.entries()) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        ipHits.delete(key);
      }
    }
  }

  return { allowed: true };
}
