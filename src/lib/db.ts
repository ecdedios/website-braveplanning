import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

let db: Database.Database | null = null;
let dbPath: string | null = null;

/** Resolve DATABASE_PATH (prod: /var/lib/bravex/bravex.db). */
function resolvePath(): string {
  return process.env.DATABASE_PATH || path.join(process.cwd(), "data", "bravex.db");
}

export function getDb(): Database.Database {
  const p = resolvePath();
  if (db && dbPath === p) return db;
  db?.close();

  if (p !== ":memory:") fs.mkdirSync(path.dirname(p), { recursive: true });
  const conn = new Database(p);
  conn.pragma("journal_mode = WAL");
  conn.pragma("busy_timeout = 5000");
  conn.exec(`
    CREATE TABLE IF NOT EXISTS signups (
      id INTEGER PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  db = conn;
  dbPath = p;
  return conn;
}

/** Returns true if a new row was inserted, false if the email already existed. */
export function insertSignup(email: string): boolean {
  const info = getDb().prepare("INSERT OR IGNORE INTO signups (email) VALUES (?)").run(email);
  return info.changes === 1;
}

export function closeDb(): void {
  db?.close();
  db = null;
  dbPath = null;
}
