import type { EstimatorResult } from "@/types/estimator";

export type LeadNotificationData = {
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
  city?: string;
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
  submittedAt: Date;
  submissionId: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safe(value: unknown): string {
  if (value === undefined || value === null || value === "") return "—";
  return escapeHtml(String(value));
}

function usd(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

function buildApprovedBoqText(data: LeadNotificationData): string {
  const res = data.result;
  if (!res) {
    return `Hi ${data.name || "there"},\n\nThank you for contacting Decoropic. We received your project brief and would love to discuss the next steps.\n\nBest regards,\nDecoropic Project Team`;
  }

  const lines = res.allocations.map(
    (a, idx) =>
      `${idx + 1}. ${a.label} (${a.percentage}%): ${usd(a.minAmount)} – ${usd(a.maxAmount)} USD`
  );

  return [
    `Hi ${data.name || "there"},`,
    ``,
    `Thank you for using the Decoropic Budget Estimator. Our advisor has reviewed your scope — here is your preliminary FOB Foshan itemised budget breakdown:`,
    ``,
    `• Estimated FOB Foshan Goods Package: ${usd(res.fobMin)} – ${usd(res.fobMax)} USD`,
    `• ${res.unitMetricLabelEn}: ${usd(res.unitMetricMin)} – ${usd(res.unitMetricMax)} USD`,
    `• Estimated Container Plan: ${res.logistics.containerRecommendation} (~${res.logistics.estimatedCbm} CBM / ${res.logistics.estimatedTons} t)`,
    `• Indicative Sea Freight (${res.logistics.regionLabelEn}): ${usd(res.logistics.oceanFreightMinUsd)} – ${usd(res.logistics.oceanFreightMaxUsd)} USD`,
    ``,
    `Indicative Category Breakdown (EXW Foshan):`,
    ...lines,
    ``,
    `To refine this ±12% planning estimate into a formal ±5% line-by-line quotation, simply reply with your floor plans or room schedule.`,
    ``,
    `Best regards,`,
    `Decoropic Project Team`,
    `WhatsApp: +86 133 9224 7649 | www.decoropic.com`
  ].join("\n");
}

export function renderLeadNotificationEmail(data: LeadNotificationData) {
  const submittedAtStr = data.submittedAt.toLocaleString("en-GB", {
    timeZone: "Africa/Accra",
    dateStyle: "medium",
    timeStyle: "short"
  });

  const grade = data.result?.leadScore?.grade ?? "B";
  const gradeColor = grade === "A" ? "#1f4a3a" : grade === "B" ? "#ae9260" : "#6b7280";

  const minStr = data.result ? usd(data.result.fobMin ?? data.result.minEstimate) : "N/A";
  const maxStr = data.result ? usd(data.result.fobMax ?? data.result.maxEstimate) : "N/A";
  const midStr = data.result ? usd(data.result.fobMid ?? data.result.midpointEstimate) : "N/A";

  const scaleBadge =
    data.track === "hotel" || data.projectType === "hotel" || data.projectType === "commercial"
      ? `${data.hotelKeys ? `${data.hotelKeys} Keys` : "Commercial"}${data.lobbyArea ? ` + Lobby ${data.lobbyArea}m²` : ""}`
      : `${data.builtUpArea ? `${data.builtUpArea}m²` : ""}`;

  const subject = data.name
    ? `[Grade ${grade} · 待审核发送清单] ${data.name} — ${data.projectType || "Project"}${scaleBadge ? ` (${scaleBadge})` : ""}${data.result ? ` · ${minStr}–${maxStr}` : ""}`
    : `[Grade ${grade} · 待审核] New Estimator BOQ Request — ${submittedAtStr}`;

  const utm = data.utm;
  const sourceSection =
    data.sourcePage || (utm && Object.values(utm).some(Boolean))
      ? `
    <div class="section">
      <h2>Source &amp; Attribution</h2>
      ${data.sourcePage ? `<div class="row"><div class="label">Landing page</div><div class="value">${safe(data.sourcePage)}</div></div>` : ""}
      ${utm?.utmSource ? `<div class="row"><div class="label">Campaign src</div><div class="value">${safe(utm.utmSource)}</div></div>` : ""}
      ${utm?.utmMedium ? `<div class="row"><div class="label">Medium</div><div class="value">${safe(utm.utmMedium)}</div></div>` : ""}
      ${utm?.utmCampaign ? `<div class="row"><div class="label">Campaign</div><div class="value">${safe(utm.utmCampaign)}</div></div>` : ""}
      ${utm?.utmContent ? `<div class="row"><div class="label">Content</div><div class="value">${safe(utm.utmContent)}</div></div>` : ""}
      ${utm?.utmTerm ? `<div class="row"><div class="label">Term</div><div class="value">${safe(utm.utmTerm)}</div></div>` : ""}
      ${utm?.referrer ? `<div class="row"><div class="label">Referrer</div><div class="value">${safe(utm.referrer)}</div></div>` : ""}
    </div>`
      : "";

  const approvedBoqBody = buildApprovedBoqText(data);
  const opener =
    data.result?.leadScore?.suggestedOpenerEn ||
    `Hi ${data.name || "there"}, this is Decoropic. We received your project BOQ request and would love to discuss further.`;

  const cleanWaDigits = data.whatsapp ? data.whatsapp.replace(/\D/g, "") : "";
  const whatsappApproveLink = cleanWaDigits
    ? `https://api.whatsapp.com/send?phone=${cleanWaDigits}&text=${encodeURIComponent(approvedBoqBody)}`
    : null;
  const whatsappQuickChatLink = cleanWaDigits
    ? `https://api.whatsapp.com/send?phone=${cleanWaDigits}&text=${encodeURIComponent(opener)}`
    : null;

  const emailSubject = `Your Decoropic Indicative BOQ (${minStr} – ${maxStr} FOB Foshan)`;
  const mailtoApproveLink = data.email
    ? `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(approvedBoqBody)}`
    : null;

  const breakdownRows = data.result?.allocations?.length
    ? `
    <div class="section">
      <h2>Internal Itemised Breakdown (EXW Foshan · NOT shown on website)</h2>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        ${data.result.allocations
          .map(
            (a) => `
          <tr>
            <td style="padding:6px 0;border-bottom:1px solid #f0ebe0;color:#222;">
              <strong>${escapeHtml(a.label)}</strong> (${a.percentage}%)
              <div style="font-size:11.5px;color:#666;">${escapeHtml(a.specSummaryEn)}</div>
            </td>
            <td style="padding:6px 0;border-bottom:1px solid #f0ebe0;text-align:right;white-space:nowrap;font-weight:600;color:#1f4a3a;vertical-align:top;">
              ${usd(a.minAmount ?? a.amount)} – ${usd(a.maxAmount ?? a.amount)}
            </td>
          </tr>`
          )
          .join("")}
      </table>
    </div>`
    : "";

  const scoreReasons = data.result?.leadScore?.reasons?.length
    ? `<div style="margin-top:8px;font-size:12px;color:#555;">Signals: ${escapeHtml(data.result.leadScore.reasons.join(" · "))}</div>`
    : "";

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #f7f3ec; padding: 20px; margin: 0; }
    .container { max-width: 660px; margin: 0 auto; background: #ffffff; border: 1px solid rgba(174, 146, 96, 0.25); border-radius: 12px; overflow: hidden; }
    .header { background: #1f4a3a; color: white; padding: 24px; }
    .header h1 { margin: 0; font-size: 21px; font-weight: 600; }
    .header .meta { margin-top: 8px; font-size: 13px; opacity: 0.9; }
    .badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; background: ${gradeColor}; color: #fff; border: 1px solid rgba(255,255,255,0.35); margin-bottom: 8px; }
    .approval-banner { background: #fbf4e4; border-bottom: 1px solid #e6d4ad; padding: 14px 24px; font-size: 13px; color: #5c451c; }
    .section { padding: 20px 24px; border-bottom: 1px solid #f0ebe0; }
    .section:last-child { border-bottom: none; }
    .section h2 { margin: 0 0 12px 0; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #ae9260; font-weight: 600; }
    .row { display: flex; padding: 4px 0; }
    .row .label { width: 145px; color: #666; font-size: 13px; flex-shrink: 0; }
    .row .value { flex: 1; color: #1a1a1a; font-size: 14px; font-weight: 500; }
    .estimate-box { background: #f7f3ec; border: 1px solid rgba(174, 146, 96, 0.35); border-radius: 8px; padding: 16px; text-align: center; }
    .estimate-box .range { font-size: 26px; font-weight: 700; color: #1f4a3a; }
    .estimate-box .midpoint { font-size: 13px; color: #555; margin-top: 4px; }
    .btn-row { margin-top: 14px; }
    .cta { display: inline-block; padding: 10px 18px; background: #1f4a3a; color: white !important; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: 600; margin: 6px 8px 0 0; }
    .cta-gold { background: #ae9260; }
    .cta-outline { background: #ffffff; color: #1f4a3a !important; border: 1px solid #1f4a3a; }
    .footer { padding: 16px 24px; background: #faf8f3; font-size: 12px; color: #888; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">GRADE ${escapeHtml(grade)} LEAD${data.result?.leadScore ? ` · SCORE ${data.result.leadScore.score}/100` : ""}</div>
      <h1>BOQ Request — Pending Your Approval${data.exitedAtStep ? ` (Mid-Flow @ ${escapeHtml(data.exitedAtStep)})` : ""}</h1>
      <div class="meta">Submitted ${escapeHtml(submittedAtStr)} · ID: ${escapeHtml(data.submissionId)}</div>
    </div>

    <div class="approval-banner">
      <strong>🔒 防泄露保护已生效：</strong>系统<strong>尚未</strong>向访客发送分项明细清单（网页端也已隐藏各品类具体美元单价）。请核实下方客户身份与公司信息，确认是真实客户后再点击下方按钮一键发送：
    </div>

    <div class="section">
      <h2>Client Vetting &amp; Approval Actions</h2>
      <div class="row"><div class="label">Name</div><div class="value">${safe(data.name)}</div></div>
      <div class="row"><div class="label">Company</div><div class="value">${safe(data.company)}</div></div>
      <div class="row"><div class="label">Email</div><div class="value">${safe(data.email)}</div></div>
      <div class="row"><div class="label">WhatsApp</div><div class="value">${safe(data.whatsapp)}</div></div>
      ${data.notes ? `<div class="row"><div class="label">Notes</div><div class="value">${safe(data.notes)}</div></div>` : ""}
      <div class="btn-row">
        ${whatsappApproveLink ? `<a href="${whatsappApproveLink}" class="cta">✓ 审核通过：WhatsApp 发送完整分项清单</a>` : ""}
        ${mailtoApproveLink ? `<a href="${mailtoApproveLink}" class="cta cta-gold">✉ 审核通过：邮件发送分项清单</a>` : ""}
        ${whatsappQuickChatLink ? `<a href="${whatsappQuickChatLink}" class="cta cta-outline">💬 先聊一下核实身份（不带明细）</a>` : ""}
      </div>
    </div>

    <div class="section">
      <h2>Project Brief &amp; Qualification</h2>
      <div class="row"><div class="label">Track / Type</div><div class="value">${safe(data.track || "residential")} / ${safe(data.projectType)}</div></div>
      ${data.builtUpArea ? `<div class="row"><div class="label">Built-up Area</div><div class="value">${data.builtUpArea} m²</div></div>` : ""}
      ${data.hotelKeys ? `<div class="row"><div class="label">Hotel Keys</div><div class="value">${data.hotelKeys} keys (~${data.avgRoomArea ?? 25} m²/room)</div></div>` : ""}
      ${data.lobbyArea || data.restaurantArea ? `<div class="row"><div class="label">Public Areas</div><div class="value">Lobby: ${data.lobbyArea ?? 0} m² · Restaurant: ${data.restaurantArea ?? 0} m²</div></div>` : ""}
      <div class="row"><div class="label">Destination</div><div class="value">${safe(data.result?.logistics?.regionLabelEn || data.city)}</div></div>
      ${data.bedrooms !== undefined ? `<div class="row"><div class="label">Bedrooms / Baths</div><div class="value">${data.bedrooms} bed / ${data.bathrooms ?? "—"} bath</div></div>` : ""}
      <div class="row"><div class="label">Style &amp; Tier</div><div class="value">${safe(data.style)} · ${safe(data.finishLevel)}</div></div>
      <div class="row"><div class="label">Service Scope</div><div class="value">${safe(data.serviceScope)}</div></div>
      <div class="row"><div class="label">Timeline</div><div class="value">${safe(data.timeline)}</div></div>
      <div class="row"><div class="label">Client Target Budget</div><div class="value">${safe(data.investmentRange || data.budget)}</div></div>
      ${data.result?.budgetFit ? `<div class="row"><div class="label">Budget-Fit Status</div><div class="value">${safe(data.result.budgetFit.status.toUpperCase())} — ${safe(data.result.budgetFit.headlineEn)}</div></div>` : ""}
      ${data.categories?.length ? `<div class="row"><div class="label">Selected Categories</div><div class="value">${escapeHtml(data.categories.join(", "))}</div></div>` : ""}
    </div>

    <div class="section">
      <h2>Estimate &amp; Container Plan</h2>
      <div class="estimate-box">
        <div class="range">${minStr} – ${maxStr} <span style="font-size:14px;font-weight:500;">FOB Foshan</span></div>
        <div class="midpoint">Midpoint: ${midStr}${data.result?.logistics ? ` · ${escapeHtml(data.result.logistics.containerRecommendation)} (${data.result.logistics.estimatedCbm} CBM / ${data.result.logistics.estimatedTons}t)` : ""}</div>
        ${data.result?.logistics ? `<div class="midpoint">Est. Sea Freight: ${usd(data.result.logistics.oceanFreightMinUsd)} – ${usd(data.result.logistics.oceanFreightMaxUsd)} USD</div>` : ""}
        ${scoreReasons}
      </div>
    </div>
${breakdownRows}
${sourceSection}
    <div class="footer">
      Decoropic Internal Sales Approval · Do not forward raw internal notes
    </div>
  </div>
</body>
</html>
  `.trim();

  return { subject, html };
}
