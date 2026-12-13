import { getCurrentUser } from "@/lib/auth";
import { googleAdsTime, toCsv } from "@/lib/csv";
import { offlineConversions } from "@/lib/leads";
import { can } from "@/lib/permissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Google Ads offline conversion import file (admins only).
 * Rows for leads with a Google click ID that became qualified or converted in the
 * date range. Conversion names must match the conversion actions you create in
 * Google Ads (defaults: "Qualified lead" and "Converted customer").
 */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user || !can(user.role, "exportLeads")) return new Response("Not allowed", { status: 403 });

  const p = new URL(request.url).searchParams;
  const today = new Date().toISOString().slice(0, 10);
  const monthAgo = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const from = /^\d{4}-\d{2}-\d{2}$/.test(p.get("from") ?? "") ? (p.get("from") as string) : monthAgo;
  const to = /^\d{4}-\d{2}-\d{2}$/.test(p.get("to") ?? "") ? (p.get("to") as string) : today;

  const qualifiedName = process.env.GOOGLE_ADS_OFFLINE_QUALIFIED_NAME || "Qualified lead";
  const convertedName = process.env.GOOGLE_ADS_OFFLINE_CONVERTED_NAME || "Converted customer";
  const inRange = (iso: string | null) => Boolean(iso && iso.slice(0, 10) >= from && iso.slice(0, 10) <= to);

  const rows: unknown[][] = [];
  for (const conversion of await offlineConversions(from, to)) {
    if (inRange(conversion.qualifiedAt)) rows.push([conversion.gclid, qualifiedName, googleAdsTime(conversion.qualifiedAt as string), "", ""]);
    if (inRange(conversion.convertedAt)) {
      rows.push([
        conversion.gclid,
        convertedName,
        googleAdsTime(conversion.convertedAt as string),
        conversion.dealValue ?? "",
        conversion.dealValue ? conversion.currency : "",
      ]);
    }
  }

  const csv = "Parameters:TimeZone=+0000\r\n" + toCsv([["Google Click ID", "Conversion Name", "Conversion Time", "Conversion Value", "Conversion Currency"], ...rows]);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="google-ads-offline-conversions-${from}-to-${to}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
