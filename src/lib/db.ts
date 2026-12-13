import "server-only";
import postgres from "postgres";

/**
 * Minimal database access layer.
 * Every query in the app goes through `query(text, params)` with numbered
 * placeholders ($1, $2 …) and explicit casts, so values are always sent as
 * bound parameters (never concatenated into SQL).
 */

export type Row = Record<string, unknown>;
export type QueryFn = (text: string, params?: unknown[]) => Promise<Row[]>;

type UnsafeClient = { unsafe: (text: string, params: unknown[]) => Promise<Row[]>; begin: unknown };

let client: ReturnType<typeof postgres> | null = null;
let override: QueryFn | null = null;

export function isDatabaseConfigured(): boolean {
  return override !== null || Boolean(process.env.DATABASE_URL);
}

function getClient() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    const sslSetting = (process.env.DATABASE_SSL ?? "").toLowerCase();
    const isLocal = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(url);
    const ssl = sslSetting === "disable" || (isLocal && sslSetting !== "require") ? false : "require";
    client = postgres(url, {
      ssl,
      max: Number(process.env.DATABASE_POOL_MAX ?? 5),
      idle_timeout: 20,
      connect_timeout: 10,
      // Transaction-mode poolers (Supabase port 6543, PgBouncer) do not support prepared statements.
      prepare: false,
      transform: { undefined: null },
      onnotice: () => {},
    });
  }
  return client;
}

export const query: QueryFn = async (text, params = []) => {
  if (override) return override(text, params);
  const sql = getClient() as unknown as UnsafeClient;
  const rows = await sql.unsafe(text, params);
  return Array.from(rows);
};

/** Used by tests to run the real SQL against a scratch database. */
export function setQueryOverride(fn: QueryFn | null) {
  override = fn;
}

/** Normalize timestamp values (Date from the driver, string from JSON) to ISO strings. */
export function toIso(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value.toISOString();
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function toStr(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}

export function toNum(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/** jsonb columns arrive parsed from the driver; tolerate strings too. */
export function toObject<T extends object>(value: unknown, fallback: T): T {
  if (value && typeof value === "object") return value as T;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? (parsed as T) : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
}
