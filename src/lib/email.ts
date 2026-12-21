const MAX_LENGTH = 254; // RFC 5321 path limit
// Pragmatic check: one @, non-empty local part, dotted domain, no whitespace.
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

/** Trim + lowercase, then validate. Returns null when invalid. */
export function normalizeEmail(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const email = input.trim().toLowerCase();
  if (email.length === 0 || email.length > MAX_LENGTH) return null;
  if (!EMAIL_RE.test(email)) return null;
  const [local] = email.split("@");
  if (local.length > 64) return null;
  return email;
}
