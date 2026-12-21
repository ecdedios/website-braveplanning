/**
 * Fixed-window, in-memory, per-IP limiter. Fine for one Node process
 * (our systemd service). State resets on restart, which is acceptable here.
 */
type Entry = { count: number; resetAt: number };
const hits = new Map<string, Entry>();

export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

export function checkRateLimit(key: string, now = Date.now()): { ok: boolean; retryAfterSec: number } {
  // Opportunistic cleanup keeps the map from growing without bound.
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return { ok: true, retryAfterSec: 0 };
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT.max) {
    return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfterSec: 0 };
}

export function resetRateLimit(): void {
  hits.clear();
}
