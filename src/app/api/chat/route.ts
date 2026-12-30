import { NextResponse } from "next/server";
import { generateGroundedFallbackReply } from "@/lib/driveon-fallback";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site-config";
import { validateChatRequest } from "@/lib/validation";
import type { ChatApiResponse } from "@/types";

export const runtime = "nodejs";

const CHAT_RATE_LIMIT = {
  maxRequests: 40,
  windowMs: 10 * 60 * 1000, // 40 messages per 10 minutes per client
};

export async function POST(request: Request) {
  const clientId = `chat:${getClientIdentifier(request)}`;
  const rate = checkRateLimit(clientId, CHAT_RATE_LIMIT);

  if (!rate.allowed) {
    return NextResponse.json<ChatApiResponse>(
      {
        ok: false,
        code: "RATE_LIMITED",
        retryAfterSeconds: rate.retryAfterSeconds ?? 60,
        error: `You have sent several messages in a short time. Please wait ${rate.retryAfterSeconds ?? 60} seconds or call ${siteConfig.contact.phoneDisplay} directly for immediate assistance.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds ?? 60),
        },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json<ChatApiResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Invalid request format. Please send a valid JSON message.",
      },
      { status: 400 }
    );
  }

  const validation = validateChatRequest(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json<ChatApiResponse>(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error:
          validation.errors.message ||
          "Please enter a valid question for HAPYRYD.",
      },
      { status: 400 }
    );
  }

  const reply = generateGroundedFallbackReply({
    message: validation.data.message,
    history: validation.data.history,
    currentPage: validation.data.currentPage,
  });

  return NextResponse.json<ChatApiResponse>({
    ok: true,
    code: "OK",
    engine: "grounded-fallback",
    reply,
  });
}
