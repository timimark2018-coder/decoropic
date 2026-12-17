import { getResendClient, getEmailConfig } from "./client";
import {
  renderLeadNotificationEmail,
  type LeadNotificationData
} from "./templates/lead-notification";

type SendResult =
  | { ok: true; messageId?: string }
  | { ok: false; reason: string };

/**
 * Sends internal lead notification ONLY to Decoropic's team inbox.
 * By design, itemized BOQ breakdowns are NEVER auto-emailed to the visitor —
 * our project advisor vets the inquiry first and decides whether to release
 * the detailed BOQ (protecting pricing models from competitor scraping/abuse).
 */
export async function sendLeadNotification(data: LeadNotificationData): Promise<SendResult> {
  const resend = getResendClient();

  if (!resend) {
    console.warn("[sendLeadNotification] Resend client not initialized (RESEND_API_KEY missing or placeholder). Lead saved to disk only.");
    return { ok: false, reason: "no_resend_client" };
  }

  const config = getEmailConfig();
  const { subject, html } = renderLeadNotificationEmail(data);

  try {
    const response = await resend.emails.send({
      from: config.fromEmail,
      to: config.notificationEmail,
      replyTo: data.email || config.notificationEmail,
      subject,
      html
    });

    if (response.error) {
      console.error("[sendLeadNotification] Resend API error:", response.error);
      return { ok: false, reason: `resend_error: ${response.error.message}` };
    }

    console.log(`[sendLeadNotification] Sent internal approval notification to ${config.notificationEmail} (id: ${response.data?.id})`);
    return { ok: true, messageId: response.data?.id };
  } catch (err) {
    console.error("[sendLeadNotification] Unexpected error:", err);
    return { ok: false, reason: err instanceof Error ? err.message : "unknown_error" };
  }
}
