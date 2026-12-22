interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();
const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_MAX_REQUESTS = 6;

export interface RateLimitOptions {
  maxRequests?: number;
  windowMs?: number;
}

function pruneExpiredEntries(now: number): void {
  if (store.size < 500) return;
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

export function checkRateLimit(
  clientKey: string,
  options?: RateLimitOptions
): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const maxRequests = options?.maxRequests ?? DEFAULT_MAX_REQUESTS;
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const now = Date.now();
  pruneExpiredEntries(now);

  const entry = store.get(clientKey);

  if (!entry || entry.resetAt <= now) {
    store.set(clientKey, {
      count: 1,
      resetAt: now + windowMs,
    });
    return { allowed: true };
  }

  if (entry.count >= maxRequests) {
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
