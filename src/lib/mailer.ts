import { Resend } from "resend";

export interface SendMailOptions {
  channel?: "contact" | "careers";
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
}

export interface MailDeliveryDiagnostic {
  channel: "contact" | "careers";
  sendingDomain: string | null;
  hasApiKey: boolean;
  hasReceiverConfig: boolean;
  hasSenderConfig: boolean;
  usingDefaultSender: boolean;
  hasReplyTo: boolean;
  httpStatus: number | null;
  errorName: string | null;
  errorCode: string | null;
  errorMessage: string | null;
}

export interface MailDeliveryResult {
  sent: boolean;
  reason?: "CONFIG_MISSING" | "SEND_FAILED";
  detail?: string;
  diagnostic?: MailDeliveryDiagnostic;
}

const EMAIL_ADDRESS_PATTERN =
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const RESEND_KEY_PATTERN = /\bre_[A-Za-z0-9_]+\b/gi;
const BEARER_TOKEN_PATTERN = /\bBearer\s+\S+/gi;
const GENERIC_SECRET_PATTERN = /\bsk-[A-Za-z0-9_-]+\b/gi;

function sanitizeDiagnosticText(value: unknown, maxLength = 400): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(RESEND_KEY_PATTERN, "[REDACTED_API_KEY]")
    .replace(BEARER_TOKEN_PATTERN, "Bearer [REDACTED]")
    .replace(GENERIC_SECRET_PATTERN, "[REDACTED_KEY]")
    .replace(EMAIL_ADDRESS_PATTERN, "[REDACTED_EMAIL]")
    .trim();
  if (!cleaned) return null;
  return cleaned.length > maxLength
    ? `${cleaned.slice(0, maxLength)}...`
    : cleaned;
}

function extractSendingDomain(fromEmail: string): string | null {
  const angleMatch = fromEmail.match(/<[^>]*@([A-Za-z0-9.-]+)[^>]*>/);
  if (angleMatch?.[1]) {
    return angleMatch[1].toLowerCase();
  }
  const directMatch = fromEmail.match(/@([A-Za-z0-9.-]+)/);
  return directMatch?.[1] ? directMatch[1].toLowerCase() : null;
}

function extractThrownErrorInfo(error: unknown): {
  errorName: string | null;
  errorCode: string | null;
  httpStatus: number | null;
  errorMessage: string | null;
} {
  if (!error || typeof error !== "object") {
    return {
      errorName: null,
      errorCode: null,
      httpStatus: null,
      errorMessage: sanitizeDiagnosticText(
        typeof error === "string"
          ? error
          : "Unexpected error while delivering email."
      ),
    };
  }

  const record = error as Record<string, unknown>;
  const errorName =
    error instanceof Error && error.name
      ? sanitizeDiagnosticText(error.name, 100)
      : typeof record.name === "string"
        ? sanitizeDiagnosticText(record.name, 100)
        : null;

  const cause =
    record.cause && typeof record.cause === "object"
      ? (record.cause as Record<string, unknown>)
      : null;

  const rawCode = record.code ?? cause?.code;
  const errorCode =
    typeof rawCode === "string" || typeof rawCode === "number"
      ? sanitizeDiagnosticText(String(rawCode), 100)
      : errorName;

  const rawStatus = record.statusCode ?? record.status;
  const httpStatus =
    typeof rawStatus === "number" && Number.isFinite(rawStatus)
      ? rawStatus
      : null;

  const baseMsg =
    error instanceof Error
      ? error.message
      : typeof record.message === "string"
        ? record.message
        : "";
  const causeMsg =
    cause && typeof cause.message === "string" ? cause.message : "";
  const combinedMessage =
    causeMsg && causeMsg !== baseMsg
      ? `${baseMsg} (cause: ${causeMsg})`
      : baseMsg || "Unexpected error while delivering email.";

  return {
    errorName,
    errorCode,
    httpStatus,
    errorMessage: sanitizeDiagnosticText(combinedMessage),
  };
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
  const channel = options.channel ?? "contact";
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = resolveCompanyReceiver(channel);
  const configuredFromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "";
  const fromEmail =
    configuredFromEmail || "HAPYRYD Website <onboarding@resend.dev>";

  const baseDiagnostic: Omit<
    MailDeliveryDiagnostic,
    "httpStatus" | "errorName" | "errorCode" | "errorMessage"
  > = {
    channel,
    sendingDomain: extractSendingDomain(fromEmail),
    hasApiKey: Boolean(apiKey),
    hasReceiverConfig: Boolean(receiverEmail),
    hasSenderConfig: Boolean(configuredFromEmail),
    usingDefaultSender: !configuredFromEmail,
    hasReplyTo: Boolean(options.replyTo?.trim()),
  };

  if (!apiKey || !receiverEmail) {
    return {
      sent: false,
      reason: "CONFIG_MISSING",
      detail:
        "Company email routing is ready; awaiting RESEND_API_KEY and CONTACT_RECEIVER_EMAIL / NEXT_PUBLIC_BUSINESS_EMAIL.",
      diagnostic: {
        ...baseDiagnostic,
        httpStatus: null,
        errorName: "ConfigMissing",
        errorCode: "CONFIG_MISSING",
        errorMessage: "Required email configuration is missing on the server.",
      },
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
      const rawErrorCode =
        "code" in error &&
        (typeof error.code === "string" || typeof error.code === "number")
          ? String(error.code)
          : error.name || null;

      return {
        sent: false,
        reason: "SEND_FAILED",
        detail: error.message || "Resend rejected the email request.",
        diagnostic: {
          ...baseDiagnostic,
          httpStatus:
            typeof error.statusCode === "number" ? error.statusCode : null,
          errorName: sanitizeDiagnosticText(error.name, 100),
          errorCode: sanitizeDiagnosticText(rawErrorCode, 100),
          errorMessage: sanitizeDiagnosticText(
            error.message || "Resend rejected the email request."
          ),
        },
      };
    }

    return { sent: true };
  } catch (error) {
    const thrownInfo = extractThrownErrorInfo(error);
    return {
      sent: false,
      reason: "SEND_FAILED",
      detail:
        error instanceof Error
          ? error.message
          : "Unexpected error while delivering email.",
      diagnostic: {
        ...baseDiagnostic,
        ...thrownInfo,
      },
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
