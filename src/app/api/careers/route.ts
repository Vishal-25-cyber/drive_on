import { NextResponse } from "next/server";
import { escapeHtml, sendBusinessEmail } from "@/lib/mailer";
import {
  checkRateLimit,
  getClientIdentifier,
  isLikelySpam,
} from "@/lib/rate-limit";
import { validateCareerApplication } from "@/lib/validation";
import type { ApiSubmissionResponse } from "@/types";

export async function POST(request: Request) {
  const clientId = `careers:${getClientIdentifier(request)}`;
  const rate = checkRateLimit(clientId);

  if (!rate.allowed) {
    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: `Too many applications submitted from this connection. Please call 86672 99454 or retry after ${rate.retryAfterSeconds ?? 60} seconds.`,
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

  const validation = validateCareerApplication(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted application fields.",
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
    "New Drive ON Career Application (Coimbatore)",
    "--------------------------------------------",
    `Candidate Name: ${data.fullName}`,
    `Mobile Number: +91 ${data.mobileNumber}`,
    `Area: ${data.area}`,
    `Applying Position: ${data.position}`,
    `Driving Experience: ${data.drivingExperience}`,
    `Message: ${data.message || "None"}`,
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; color: #171719; line-height: 1.6;">
      <h2 style="color: #521526; margin-bottom: 12px;">New Drive ON Job Application</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 6px 0; font-weight: bold;">Candidate Name:</td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Mobile Number:</td><td>+91 ${escapeHtml(data.mobileNumber)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Coimbatore Area:</td><td>${escapeHtml(data.area)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Position:</td><td>${escapeHtml(data.position)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Experience:</td><td>${escapeHtml(data.drivingExperience)}</td></tr>
      </table>
      <p style="margin-top: 16px;"><strong>Notes:</strong><br/>${escapeHtml(data.message || "No additional notes").replace(/\n/g, "<br/>")}</p>
    </div>
  `;

  const result = await sendBusinessEmail({
    channel: "careers",
    subject: `[Drive ON Careers] ${data.position} - ${data.fullName} (${data.area})`,
    text: textLines.join("\n"),
    html,
  });

  if (!result.sent) {
    if (result.reason === "CONFIG_MISSING") {
      return NextResponse.json<ApiSubmissionResponse>(
        {
          ok: false,
          code: "CONFIG_MISSING",
          message:
            "Application email delivery is not configured on the server yet. Your application has NOT been sent online—please call 86672 99454 directly or submit your validated details via WhatsApp below.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json<ApiSubmissionResponse>(
      {
        ok: false,
        code: "SEND_FAILED",
        message:
          "Could not submit your application via email right now. Please call 86672 99454 directly to apply.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json<ApiSubmissionResponse>({
    ok: true,
    code: "SENT",
    message:
      "Application received. Our recruitment coordinator in Coimbatore will contact you regarding verification and document review.",
  });
}
