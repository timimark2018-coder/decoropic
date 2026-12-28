import { NextResponse } from "next/server";
import { calculateEstimatorResult } from "@/lib/estimator/calculate";
import { sanitizePublicEstimatorResult } from "@/lib/estimator/protect";
import { estimatorLeadSchema } from "@/lib/validations/estimator";
import { persistLeadCapture } from "@/services/lead-capture";

export async function POST(request: Request) {
  const json = await request.json();
  const result = estimatorLeadSchema.safeParse(json);

  if (!result.success) {
    return NextResponse.json({ ok: false, errors: result.error.flatten() }, { status: 400 });
  }

  // Full calculation (with itemized category USD breakdown & sales grading) goes ONLY
  // to internal persistence + sales team email for manual review and approval.
  const fullCalculation = calculateEstimatorResult(result.data);
  const stored = await persistLeadCapture("estimator", {
    ...result.data,
    result: fullCalculation
  });

  if (!stored.persisted && !stored.notified) {
    return NextResponse.json(
      {
        ok: false,
        code: "lead_not_captured",
        error:
          "We could not record your inquiry just now. Please message us on WhatsApp +86 133 9224 7649 or email service@decoropic.com."
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    persisted: stored.persisted,
    notified: stored.notified,
    data: {
      id: stored.id,
      result: sanitizePublicEstimatorResult(fullCalculation)
    }
  });
}
