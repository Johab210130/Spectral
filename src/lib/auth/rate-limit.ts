interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const globalForRateLimit = globalThis as unknown as {
  __spectraRateLimit?: Map<string, RateLimitEntry>;
};

function getMap(): Map<string, RateLimitEntry> {
  if (!globalForRateLimit.__spectraRateLimit) {
    globalForRateLimit.__spectraRateLimit = new Map();
  }
  return globalForRateLimit.__spectraRateLimit;
}

export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const map = getMap();
  const now = Date.now();
  const entry = map.get(key);

  if (!entry || now > entry.resetAt) {
    map.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (entry.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  entry.count += 1;
  return { allowed: true, remaining: limit - entry.count };
}
