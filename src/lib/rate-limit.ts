import "server-only";
import { isDatabaseConfigured, query } from "./db";

/**
 * Sliding-window rate limiting. An in-memory window catches bursts on a single
 * server instance; when a database is configured, a shared counter applies
 * the limit across all instances (important on serverless hosting).
 */

const memory = new Map<string, number[]>();

function memoryHit(bucket: string, windowMs: number): number {
  const now = Date.now();
  const hits = (memory.get(bucket) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  memory.set(bucket, hits);
  if (memory.size > 5000) {
    for (const [key, list] of memory) {
      if (!list.some((t) => now - t < windowMs)) memory.delete(key);
    }
  }
  return hits.length;
}

export async function rateLimit(bucket: string, limit: number, windowSeconds: number): Promise<{ allowed: boolean; count: number }> {
  const local = memoryHit(bucket, windowSeconds * 1000);
  if (local > limit) return { allowed: false, count: local };
  if (!isDatabaseConfigured()) return { allowed: true, count: local };
  try {
    const rows = await query(
      `with hit as (insert into rate_limit_hits (bucket) values ($1::text))
       select count(*)::int as hits from rate_limit_hits
       where bucket = $1::text and created_at > now() - make_interval(secs => $2::int)`,
      [bucket, windowSeconds],
    );
    const count = Number(rows[0]?.hits ?? 0) + 1;
    if (Math.random() < 0.02) {
      await query("delete from rate_limit_hits where created_at < now() - interval '2 days'");
    }
    return { allowed: count <= limit, count };
  } catch (error) {
    console.error("[rate-limit] Database check failed, using in-memory limit only:", (error as Error).message);
    return { allowed: true, count: local };
  }
}
