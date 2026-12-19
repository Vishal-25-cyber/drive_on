import { Resend } from "resend";

export interface SendMailOptions {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
}

export interface MailDeliveryResult {
  sent: boolean;
  reason?: "CONFIG_MISSING" | "SEND_FAILED";
  detail?: string;
}

export async function sendBusinessEmail(
  options: SendMailOptions
): Promise<MailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "Drive ON Website <onboarding@resend.dev>";

  if (!apiKey || !receiverEmail) {
    return {
      sent: false,
      reason: "CONFIG_MISSING",
      detail:
        "Online email delivery is not configured yet (RESEND_API_KEY or CONTACT_RECEIVER_EMAIL missing).",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [receiverEmail],
      subject: options.subject,
      replyTo: options.replyTo,
      text: options.text,
      html: options.html,
    });

    if (error) {
      return {
        sent: false,
        reason: "SEND_FAILED",
        detail: error.message || "Resend rejected the email request.",
      };
    }

    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      reason: "SEND_FAILED",
      detail:
        error instanceof Error
          ? error.message
          : "Unexpected error while delivering email.",
    };
  }
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
