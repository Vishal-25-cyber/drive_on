interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6;

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const entry = store.get(clientKey);

  if (!entry || entry.resetAt <= now) {
    store.set(clientKey, {
      count: 1,
      resetAt: now + WINDOW_MS,
    });
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  store.set(clientKey, entry);
  return { allowed: true };
}

export function getClientIdentifier(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local-client";
}

export function isLikelySpam(
  honeypotValue?: string,
  formStartedAt?: number
): boolean {
  if (honeypotValue && honeypotValue.trim().length > 0) {
    return true;
  }
  // Reject automated submissions posted instantaneously (< 1.5s after mount)
  if (typeof formStartedAt === "number" && Number.isFinite(formStartedAt)) {
    const elapsed = Date.now() - formStartedAt;
    if (elapsed >= 0 && elapsed < 1500) {
      return true;
    }
  }
  return false;
}
