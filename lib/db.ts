import { Pool } from "pg";
import { runMigrations } from "./migrate";

// Minimal surface shared by the real pg Pool and the in-memory test adapter.
export interface Queryable {
  query(text: string, params?: unknown[]): Promise<{ rows: unknown[] }>;
}

let pool: Pool | undefined;
let migrated: Promise<void> | undefined;

export function getPool(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL n'est pas défini.");
    }
    pool = new Pool({ connectionString });
  }
  return pool;
}

// Runs schema migrations + seed exactly once per process (memoised promise).
export function ensureMigrated(db: Queryable = getPool()): Promise<void> {
  if (!migrated) {
    migrated = runMigrations(db);
  }
  return migrated;
}

// Returns a migrated pool ready for queries.
export async function getDb(): Promise<Pool> {
  const p = getPool();
  await ensureMigrated(p);
  return p;
}
