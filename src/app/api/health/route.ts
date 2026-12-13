import { isDatabaseConfigured, query } from "@/lib/db";
import { isEmailConfigured } from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Uptime check. Reports which delivery channels are working, without exposing configuration values. */
export async function GET() {
  let database: "up" | "down" | "not_configured" = "not_configured";
  if (isDatabaseConfigured()) {
    try {
      await query("select 1");
      database = "up";
    } catch {
      database = "down";
    }
  }
  const email = isEmailConfigured() ? "configured" : "not_configured";
  const ok = database !== "down" && (database === "up" || email === "configured");
  return Response.json(
    { ok, database, email, time: new Date().toISOString() },
    { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
