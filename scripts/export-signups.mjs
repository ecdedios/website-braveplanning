#!/usr/bin/env node
// Usage: DATABASE_PATH=/var/lib/bravex/bravex.db node scripts/export-signups.mjs > signups.csv
import Database from "better-sqlite3";

const path = process.env.DATABASE_PATH || "./data/bravex.db";
const db = new Database(path, { readonly: true, fileMustExist: true });
const rows = db.prepare("SELECT id, email, created_at FROM signups ORDER BY id").all();

// Quote fields, and neutralise spreadsheet formula injection (=, +, -, @ at start).
const cell = (v) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replaceAll('"', '""')}"`;
};

process.stdout.write("id,email,created_at\n");
for (const r of rows) process.stdout.write([r.id, r.email, r.created_at].map(cell).join(",") + "\n");
db.close();
console.error(`Exported ${rows.length} signup(s) from ${path}`);
