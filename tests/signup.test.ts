import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Database from "better-sqlite3";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/signup/route";
import { closeDb } from "@/lib/db";
import { normalizeEmail } from "@/lib/email";
import { RATE_LIMIT, resetRateLimit } from "@/lib/rateLimit";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bravex-test-"));
const dbFile = path.join(tmp, "test.db");
process.env.DATABASE_PATH = dbFile;

function req(body: unknown, ip = "203.0.113.1", raw = false) {
  return new Request("http://localhost/api/signup", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": ip },
    body: raw ? (body as string) : JSON.stringify(body),
  });
}

function rows() {
  if (!fs.existsSync(dbFile)) return []; // route never opened the DB
  const c = new Database(dbFile, { readonly: true });
  const r = c.prepare("SELECT email FROM signups ORDER BY id").all() as { email: string }[];
  c.close();
  return r.map((x) => x.email);
}

beforeEach(() => {
  closeDb();
  fs.rmSync(dbFile, { force: true });
  fs.rmSync(dbFile + "-wal", { force: true });
  fs.rmSync(dbFile + "-shm", { force: true });
  resetRateLimit();
});

afterAll(() => {
  closeDb();
  fs.rmSync(tmp, { recursive: true, force: true });
});

describe("normalizeEmail", () => {
  it("trims and lowercases", () => expect(normalizeEmail("  Jo@Example.COM ")).toBe("jo@example.com"));
  it.each(["", "nope", "a@b", "a b@c.com", "a@@c.com", "@c.com", "a@c..com", 42, null])(
    "rejects %j",
    (v) => expect(normalizeEmail(v)).toBeNull(),
  );
  it("rejects overlong addresses", () => expect(normalizeEmail("a".repeat(250) + "@x.com")).toBeNull());
});

describe("POST /api/signup", () => {
  it("stores a valid email, normalized", async () => {
    const res = await POST(req({ email: "  Hello@Example.com " }));
    expect(res.status).toBe(200);
    expect(rows()).toEqual(["hello@example.com"]);
  });

  it("gives the same response for new and duplicate emails", async () => {
    const a = await POST(req({ email: "dup@example.com" }));
    const b = await POST(req({ email: "DUP@example.com" }));
    expect(b.status).toBe(a.status);
    expect(await b.json()).toEqual(await a.json());
    expect(rows()).toEqual(["dup@example.com"]);
  });

  it("rejects invalid emails with 400 and stores nothing", async () => {
    const res = await POST(req({ email: "not-an-email" }));
    expect(res.status).toBe(400);
    expect(rows()).toEqual([]);
  });

  it("rejects malformed JSON and missing fields", async () => {
    expect((await POST(req("{oops", "203.0.113.2", true))).status).toBe(400);
    expect((await POST(req({}, "203.0.113.3"))).status).toBe(400);
  });

  it("rejects oversized bodies", async () => {
    const res = await POST(req({ email: "a@b.com", pad: "x".repeat(5000) }));
    expect(res.status).toBe(413);
  });

  it("honeypot: looks successful but stores nothing", async () => {
    const res = await POST(req({ email: "bot@example.com", website: "http://spam" }));
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
    expect(rows()).toEqual([]);
  });

  it("treats SQL metacharacters as data (parameterized)", async () => {
    const res = await POST(req({ email: "x'); DROP TABLE signups;--@example.com" }));
    // Whether or not the address validates, the table must survive.
    expect([200, 400]).toContain(res.status);
    expect((await POST(req({ email: "ok@example.com" }))).status).toBe(200);
    expect(rows()).toContain("ok@example.com");
  });

  it("rate limits per CF-Connecting-IP, not globally", async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) {
      expect((await POST(req({ email: `u${i}@example.com` }, "198.51.100.7"))).status).toBe(200);
    }
    const blocked = await POST(req({ email: "late@example.com" }, "198.51.100.7"));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBeTruthy();
    expect((await POST(req({ email: "other@example.com" }, "198.51.100.8"))).status).toBe(200);
  });

  it("uses WAL mode and the specified schema", async () => {
    await POST(req({ email: "wal@example.com" }));
    const c = new Database(dbFile, { readonly: true });
    expect(c.pragma("journal_mode", { simple: true })).toBe("wal");
    const cols = c.prepare("PRAGMA table_info(signups)").all() as { name: string; notnull: number; pk: number }[];
    expect(cols.map((x) => x.name)).toEqual(["id", "email", "created_at"]);
    c.close();
  });
});
