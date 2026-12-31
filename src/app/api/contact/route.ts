import { NextResponse } from "next/server";
import { escapeHtml, sendBusinessEmail } from "@/lib/mailer";
import {
  checkRateLimit,
  getClientIdentifier,
  isLikelySpam,
} from "@/lib/rate-limit";
import { validateContactEnquiry } from "@/lib/validation";
import type { ApiSubmissionResponse } from "@/types";

export async function POST(request: Request) {
  const clientId = `contact:${getClientIdentifier(request)}`;
  const rate = checkRateLimit(clientId);

  if (!rate.allowed) {
    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: `Too many requests submitted recently. Please call 86672 99454 directly or try again in ${rate.retryAfterSeconds ?? 60} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }

  const validation = validateContactEnquiry(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted form fields.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const data = validation.data;

  if (isLikelySpam(data.website, data.formStartedAt)) {
    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message:
          "Automated submission blocked by spam protection. Please submit normally or call 86672 99454.",
      },
      { status: 400 }
    );
  }

  const textLines = [
    "New HAPYRYD Service Enquiry (Coimbatore)",
    "----------------------------------------",
    `Full Name: ${data.fullName}`,
    `Mobile: +91 ${data.phone}`,
    `Email: ${data.email || "Not provided"}`,
    `Service: ${data.serviceType}`,
    `Pickup Area / Venue: ${data.pickupArea}`,
    `Preferred Date & Time: ${data.preferredDateTime || "Not specified"}`,
    `Message: ${data.message}`,
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; color: #171719; line-height: 1.6;">
      <h2 style="color: #521526; margin-bottom: 12px;">New HAPYRYD Service Enquiry</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Mobile:</td><td>+91 ${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(data.email || "Not provided")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Service:</td><td>${escapeHtml(data.serviceType)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Pickup Area / Venue:</td><td>${escapeHtml(data.pickupArea)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Preferred Time:</td><td>${escapeHtml(data.preferredDateTime || "Not specified")}</td></tr>
      </table>
      <p style="margin-top: 16px;"><strong>Message:</strong><br/>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
    </div>
  `;

  const result = await sendBusinessEmail({
    channel: "contact",
    subject: `[HAPYRYD Enquiry] ${data.serviceType} - ${data.pickupArea} (${data.fullName})`,
    replyTo: data.email,
    text: textLines.join("\n"),
    html,
  });

  if (!result.sent) {
    console.error("[HAPYRYD][POST /api/contact] Booking email delivery failed", {
      reason: result.reason,
      httpStatus: result.diagnostic?.httpStatus ?? null,
      errorName: result.diagnostic?.errorName ?? null,
      errorCode: result.diagnostic?.errorCode ?? null,
      errorMessage: result.diagnostic?.errorMessage ?? null,
      sendingDomain: result.diagnostic?.sendingDomain ?? null,
      hasApiKey: result.diagnostic?.hasApiKey ?? false,
      hasReceiverConfig: result.diagnostic?.hasReceiverConfig ?? false,
      hasSenderConfig: result.diagnostic?.hasSenderConfig ?? false,
      usingDefaultSender: result.diagnostic?.usingDefaultSender ?? false,
      hasReplyTo: result.diagnostic?.hasReplyTo ?? false,
    });

    if (result.reason === "CONFIG_MISSING") {
      return NextResponse.json<ApiSubmissionResponse>(
        {
          ok: false,
          code: "CONFIG_MISSING",
          message:
            "Email delivery is awaiting business email & Resend configuration. Your enquiry has NOT been sent automatically—please call 86672 99454 or tap WhatsApp to send your details right away.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "SEND_FAILED",
        message:
          "We could not deliver your enquiry via email right now. Please call 86672 99454 directly for immediate assistance.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json<ApiSubmissionResponse>({
    ok: true,
    code: "SENT",
    message:
      "Thank you. Your booking enquiry has been delivered to HAPYRYD. For urgent pickups, please also call 86672 99454.",
  });
}
