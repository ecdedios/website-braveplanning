import { insertSignup } from "@/lib/db";
import { normalizeEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rateLimit";

const MAX_BODY_BYTES = 2048;
const SUCCESS = "You're on the list. We'll send one note when we open in San Antonio.";

function json(body: { ok: boolean; message: string }, status: number, headers?: Record<string, string>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: Request) {
  // Behind Cloudflare, the origin firewall only admits Cloudflare, so this header is trustworthy.
  const ip = request.headers.get("cf-connecting-ip")?.trim() || "unknown";

  const limit = checkRateLimit(ip);
  if (!limit.ok) {
    return json(
      { ok: false, message: "Too many tries. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  let payload: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return json({ ok: false, message: "That request was too large." }, 413);
    }
    payload = JSON.parse(text);
  } catch {
    return json({ ok: false, message: "We couldn't read that. Please try again." }, 400);
  }

  const { email: rawEmail, website } = (payload ?? {}) as Record<string, unknown>;

  // Honeypot: bots fill it. Pretend success, store nothing.
  if (typeof website === "string" && website.trim() !== "") {
    return json({ ok: true, message: SUCCESS }, 200);
  }

  const email = normalizeEmail(rawEmail);
  if (!email) {
    return json({ ok: false, message: "That email doesn't look right. Please check it and try again." }, 400);
  }

  try {
    insertSignup(email); // new and duplicate emails get the identical response
  } catch (err) {
    console.error("signup insert failed", err instanceof Error ? err.message : err);
    return json({ ok: false, message: "Something went wrong on our end. Please try again soon." }, 500);
  }

  return json({ ok: true, message: SUCCESS }, 200);
}
