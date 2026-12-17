import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { EstimatorResult } from "@/types/estimator";

type SubmissionKind = "contact" | "estimator";

type EstimatorLeadPayload = {
  name?: string;
  company?: string;
  email?: string;
  whatsapp?: string;
  notes?: string;
  track?: string;
  projectType?: string;
  builtUpArea?: number;
  hotelKeys?: number;
  avgRoomArea?: number;
  lobbyArea?: number;
  restaurantArea?: number;
  projectLocation?: string;
  location?: string;
  destinationRegion?: string;
  bedrooms?: number;
  bathrooms?: number;
  style?: string;
  finishLevel?: string;
  serviceScope?: string;
  categories?: string[];
  investmentRange?: string;
  timeline?: string;
  budget?: string;
  sourcePage?: string;
  exitedAtStep?: string;
  utm?: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    utmTerm?: string;
    referrer?: string;
  };
  result?: EstimatorResult;
};

export async function persistLeadCapture(kind: SubmissionKind, payload: Record<string, unknown>) {
  const id = randomUUID();
  const dir = path.join(process.cwd(), ".submissions", kind);
  const record = {
    id,
    kind,
    createdAt: new Date().toISOString(),
    ...payload
  };

  let persisted = true;
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${id}.json`), `${JSON.stringify(record, null, 2)}\n`, "utf8");
  } catch (err) {
    console.warn("[lead-capture] disk write failed (continuing without persistence):", err);
    persisted = false;
  }

  let notified = false;
  let notifyReason: string | undefined;

  if (kind === "estimator" || kind === "contact") {
    const p = payload as EstimatorLeadPayload;
    try {
      const { sendLeadNotification } = await import("@/lib/email/send-lead-notification");
      const sent = await sendLeadNotification({
        name: p.name,
        company: p.company,
        email: p.email,
        whatsapp: p.whatsapp,
        notes: p.notes,
        track: p.track,
        projectType: p.projectType,
        builtUpArea: p.builtUpArea,
        hotelKeys: p.hotelKeys,
        avgRoomArea: p.avgRoomArea,
        lobbyArea: p.lobbyArea,
        restaurantArea: p.restaurantArea,
        city: p.projectLocation || p.location,
        destinationRegion: p.destinationRegion,
        bedrooms: p.bedrooms,
        bathrooms: p.bathrooms,
        style: p.style,
        finishLevel: p.finishLevel,
        serviceScope: p.serviceScope,
        categories: p.categories,
        investmentRange: p.investmentRange,
        timeline: p.timeline,
        budget: p.budget,
        sourcePage: p.sourcePage,
        exitedAtStep: p.exitedAtStep,
        utm: p.utm,
        result: p.result,
        submittedAt: new Date(),
        submissionId: id
      });
      notified = sent.ok;
      notifyReason = sent.ok ? undefined : sent.reason;
    } catch (err) {
      console.error("[lead-capture] Email notification failed:", err);
      notifyReason = err instanceof Error ? err.message : "unknown_error";
    }
  }

  if (!persisted && !notified) {
    console.error(
      `[lead-capture] LEAD LOST: kind=${kind} id=${id} persisted=false notified=false reason=${notifyReason ?? "n/a"}`
    );
  }

  return { id, persisted, notified, notifyReason };
}
