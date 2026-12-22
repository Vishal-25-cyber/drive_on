import OpenAI from "openai";
import { NextResponse } from "next/server";
import { buildChatbotSystemPrompt } from "@/lib/chatbot-knowledge";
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

const DEFAULT_OPENAI_MODEL = "gpt-4o-mini";

function supportsSamplingTemperature(model: string): boolean {
  return !/^(o1|o3|o4|gpt-5)/i.test(model.trim());
}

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
          "Please enter a valid question for Drive ON.",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    const fallbackReply = generateGroundedFallbackReply({
      message: validation.data.message,
      history: validation.data.history,
      currentPage: validation.data.currentPage,
    });
    return NextResponse.json<ChatApiResponse>({
      ok: true,
      code: "OK",
      engine: "grounded-fallback",
      reply: fallbackReply,
    });
  }

  const model = process.env.OPENAI_MODEL?.trim() || DEFAULT_OPENAI_MODEL;
  const baseURL = process.env.OPENAI_BASE_URL?.trim() || undefined;
  const systemPrompt = buildChatbotSystemPrompt(validation.data.currentPage);

  try {
    const client = new OpenAI({
      apiKey,
      baseURL,
      timeout: 25000,
      maxRetries: 1,
    });

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
      ...validation.data.history.map((turn) => ({
        role: turn.role,
        content: turn.content,
      })),
      { role: "user", content: validation.data.message },
    ];

    const completion = await client.chat.completions.create({
      model,
      messages,
      max_completion_tokens: 650,
      ...(supportsSamplingTemperature(model) ? { temperature: 0.35 } : {}),
    });

    const reply = completion.choices[0]?.message?.content?.trim();

    if (!reply) {
      const fallbackReply = generateGroundedFallbackReply({
        message: validation.data.message,
        history: validation.data.history,
        currentPage: validation.data.currentPage,
      });
      return NextResponse.json<ChatApiResponse>({
        ok: true,
        code: "OK",
        engine: "grounded-fallback",
        reply: fallbackReply,
      });
    }

    return NextResponse.json<ChatApiResponse>({
      ok: true,
      code: "OK",
      engine: "openai",
      reply,
    });
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      const status = error.status ?? 502;
      console.error(
        `[Drive ON Chat] OpenAI API error (status=${status}, type=${error.type ?? "unknown"}), using grounded fallback`
      );
    } else {
      console.error("[Drive ON Chat] Unexpected chat completion error, using grounded fallback");
    }

    const fallbackReply = generateGroundedFallbackReply({
      message: validation.data.message,
      history: validation.data.history,
      currentPage: validation.data.currentPage,
    });

    return NextResponse.json<ChatApiResponse>({
      ok: true,
      code: "OK",
      engine: "grounded-fallback",
      reply: fallbackReply,
    });
  }
}
