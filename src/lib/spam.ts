import "server-only";

export const MIN_FILL_MS = 2000;
export const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

export type SpamVerdict = { ok: true } | { ok: false; reason: "honeypot" | "too_fast" | "expired" | "turnstile"; message: string };

/**
 * Honeypot and timing checks. Honeypot hits are treated as bots and silently accepted by the caller.
 * The form reports how long it was open, measured on the visitor's own clock, so a device whose
 * clock differs from the server's is never mistaken for a bot.
 */
export function checkSubmission(body: { website?: unknown; elapsedMs?: unknown }): SpamVerdict {
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return { ok: false, reason: "honeypot", message: "" };
  }
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : Number(body.elapsedMs);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return { ok: false, reason: "too_fast", message: "That was quick. Please wait a moment and send the form again." };
  }
  if (elapsed > MAX_FORM_AGE_MS) {
    return { ok: false, reason: "expired", message: "This form has been open for a long time. Refresh the page and try again." };
  }
  return { ok: true };
}

/** Cloudflare Turnstile verification, used only when TURNSTILE_SECRET_KEY is set. */
export async function verifyTurnstile(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await response.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch (error) {
    console.error("[spam] Turnstile verification failed:", (error as Error).message);
    return false;
  }
}
