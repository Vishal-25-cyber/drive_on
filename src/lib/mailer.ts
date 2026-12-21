import { Resend } from "resend";

export interface SendMailOptions {
  channel?: "contact" | "careers";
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

function resolveCompanyReceiver(channel: "contact" | "careers"): string {
  if (channel === "careers") {
    return (
      process.env.CAREERS_RECEIVER_EMAIL?.trim() ||
      process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
      process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() ||
      ""
    );
  }

  return (
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() ||
    ""
  );
}

export async function sendBusinessEmail(
  options: SendMailOptions
): Promise<MailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = resolveCompanyReceiver(options.channel ?? "contact");
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Drive ON Website <onboarding@resend.dev>";

  if (!apiKey || !receiverEmail) {
    return {
      sent: false,
      reason: "CONFIG_MISSING",
      detail:
        "Company email routing is ready; awaiting RESEND_API_KEY and CONTACT_RECEIVER_EMAIL / NEXT_PUBLIC_BUSINESS_EMAIL.",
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
