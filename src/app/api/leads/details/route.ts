import { after } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { addLeadDetails, addLeadEvent } from "@/lib/leads";
import { validateDetails } from "@/lib/lead-validation";
import { notifyLeadDetails, postWebhook } from "@/lib/notify";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Step two: project details attached to a saved enquiry via a short-lived, single-use token. */
export async function POST(request: Request) {
  if (!isSameOrigin(request.headers)) return json({ ok: false }, 403);
  const raw = await request.text();
  if (raw.length > 8000) return json({ ok: false }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ ok: false }, 400);
  }

  const limit = await rateLimit(`details:${hashIp(clientIp(request.headers))}`, 10, 600);
  if (!limit.allowed) return json({ ok: false }, 429);

  const token = typeof body.token === "string" ? body.token : "";
  if (!/^[A-Za-z0-9_-]{40,64}$/.test(token)) return json({ ok: false, message: "This link is not valid." }, 400);

  const check = validateDetails(body);
  if (!check.ok) return json({ ok: false, errors: check.errors }, 400);

  if (!isDatabaseConfigured()) {
    return json({ ok: false, message: "Details can't be saved right now." }, 503);
  }

  try {
    const updated = await addLeadDetails(token, check.value);
    if (!updated) return json({ ok: false, message: "This form has expired. You can share these details when we talk." }, 410);
    after(async () => {
      const [emailed, hooked] = await Promise.all([
        notifyLeadDetails({ ...updated, description: check.value.description, budget: check.value.budget, company: check.value.company }),
        postWebhook("lead.details_added", { id: updated.id, reference: updated.reference, ...check.value }),
      ]);
      if (emailed === "failed") await addLeadEvent(updated.id, "email_failed", { step: "details" });
      if (hooked === "failed") await addLeadEvent(updated.id, "webhook_failed", { step: "details" });
    });
    return json({ ok: true });
  } catch (error) {
    console.error("[leads] Could not save details:", (error as Error).message);
    return json({ ok: false, message: "We couldn't save these details." }, 500);
  }
}
