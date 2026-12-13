import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

let warned = false;

function appSecret(): string {
  const secret = process.env.APP_SECRET ?? "";
  if (secret.length >= 32) return secret;
  if (!warned) {
    console.warn("[security] APP_SECRET is missing or shorter than 32 characters. Set it in production.");
    warned = true;
  }
  return `insecure-development-secret-${secret}`;
}

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

/** One-way, keyed hash of an IP address: useful for rate limiting without storing the address. */
export function hashIp(ip: string): string {
  return createHmac("sha256", appSecret()).update(ip).digest("hex").slice(0, 32);
}

export function hmacSignature(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("hex");
}

export function randomToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Client IP from proxy headers (Vercel, Cloudflare, nginx). */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("cf-connecting-ip") ?? headers.get("x-real-ip") ?? "unknown";
}

/** Rejects cross-site POSTs: the Origin header, when present, must match the host. */
export function isSameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin) return true;
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  try {
    return Boolean(host) && new URL(origin).host === host;
  } catch {
    return false;
  }
}

const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

/** Human-friendly lead reference, e.g. EPS-7K3M9Q. */
export function leadReference(prefix = "EPS"): string {
  const bytes = randomBytes(6);
  let out = "";
  for (const byte of bytes) out += CROCKFORD[byte % 32];
  return `${prefix}-${out}`;
}
