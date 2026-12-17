import { NextResponse } from "next/server";
import { calculateEstimatorResult } from "@/lib/estimator/calculate";
import { checkPreviewRateLimit, getClientIp, sanitizePublicEstimatorResult } from "@/lib/estimator/protect";
import { estimatorPreviewSchema } from "@/lib/validations/estimator";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkPreviewRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many estimate requests in a short time. Please wait a few minutes or contact our team on WhatsApp."
      },
      {
        status: 429,
        headers: limit.retryAfterSec ? { "Retry-After": String(limit.retryAfterSec) } : undefined
      }
    );
  }

  const json = await request.json();
  const result = estimatorPreviewSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json({ ok: false, errors: result.error.flatten() }, { status: 400 });
  }

  const fullCalculation = calculateEstimatorResult(result.data);

  return NextResponse.json({
    ok: true,
    data: sanitizePublicEstimatorResult(fullCalculation)
  });
}
