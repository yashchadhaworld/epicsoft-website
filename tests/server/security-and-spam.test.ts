import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hashIp, isSameOrigin, leadReference, safeEqual } from "@/lib/security";
import { checkSubmission, MAX_FORM_AGE_MS, verifyTurnstile } from "@/lib/spam";

describe("lead references", () => {
  test("use the EPS-XXXXXX format without ambiguous characters", () => {
    for (let i = 0; i < 200; i++) assert.match(leadReference(), /^EPS-[0-9A-HJKMNP-TV-Z]{6}$/);
  });
});

describe("request checks", () => {
  test("accepts same-origin posts and posts without an Origin header", () => {
    assert.equal(isSameOrigin(new Headers({ host: "epicsoft.example", origin: "https://epicsoft.example" })), true);
    assert.equal(isSameOrigin(new Headers({ host: "epicsoft.example" })), true);
    assert.equal(isSameOrigin(new Headers({ host: "internal:3000", "x-forwarded-host": "epicsoft.example", origin: "https://epicsoft.example" })), true);
  });

  test("rejects cross-site and malformed origins", () => {
    assert.equal(isSameOrigin(new Headers({ host: "epicsoft.example", origin: "https://attacker.example" })), false);
    assert.equal(isSameOrigin(new Headers({ host: "epicsoft.example", origin: "null" })), false);
  });

  test("reads the client IP from proxy headers", () => {
    assert.equal(clientIp(new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" })), "203.0.113.7");
    assert.equal(clientIp(new Headers({ "cf-connecting-ip": "198.51.100.4" })), "198.51.100.4");
    assert.equal(clientIp(new Headers()), "unknown");
  });

  test("hashes IP addresses so they are never stored", () => {
    const hash = hashIp("203.0.113.7");
    assert.match(hash, /^[0-9a-f]{32}$/);
    assert.equal(hash, hashIp("203.0.113.7"));
    assert.notEqual(hash, hashIp("203.0.113.8"));
    assert.ok(!hash.includes("203"));
  });

  test("compares secrets in constant time", () => {
    assert.equal(safeEqual("abc", "abc"), true);
    assert.equal(safeEqual("abc", "abd"), false);
    assert.equal(safeEqual("abc", "abcd"), false);
  });
});

describe("spam checks", () => {
  test("flags the hidden honeypot field", () => {
    const verdict = checkSubmission({ website: "http://spam.example", elapsedMs: 10_000 });
    assert.equal(verdict.ok, false);
    if (!verdict.ok) assert.equal(verdict.reason, "honeypot");
  });

  test("rejects forms sent faster than a person could fill them", () => {
    for (const elapsedMs of [0, 500, undefined, "abc"]) {
      const verdict = checkSubmission({ website: "", elapsedMs });
      assert.equal(verdict.ok, false);
      if (!verdict.ok) assert.equal(verdict.reason, "too_fast");
    }
  });

  test("rejects forms left open for more than a day", () => {
    const verdict = checkSubmission({ elapsedMs: MAX_FORM_AGE_MS + 1 });
    assert.equal(verdict.ok, false);
    if (!verdict.ok) assert.equal(verdict.reason, "expired");
  });

  test("accepts normal submissions, whatever the visitor's clock says", () => {
    assert.deepEqual(checkSubmission({ website: "", elapsedMs: 45_000 }), { ok: true });
    assert.deepEqual(checkSubmission({ elapsedMs: "8000" }), { ok: true });
  });

  test("Turnstile is skipped when no secret key is configured", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;
    assert.equal(await verifyTurnstile(undefined, "203.0.113.7"), true);
  });

  test("Turnstile requires a token when a secret key is configured", async () => {
    process.env.TURNSTILE_SECRET_KEY = "test-secret";
    try {
      assert.equal(await verifyTurnstile("", "203.0.113.7"), false);
    } finally {
      delete process.env.TURNSTILE_SECRET_KEY;
    }
  });
});

describe("rate limiting without a database", () => {
  test("allows the limit, then blocks further requests in the window", async () => {
    delete process.env.DATABASE_URL;
    const bucket = `test:${Date.now()}:${Math.random()}`;
    for (let i = 1; i <= 3; i++) assert.equal((await rateLimit(bucket, 3, 60)).allowed, true, `request ${i}`);
    const blocked = await rateLimit(bucket, 3, 60);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.count, 4);
  });
});
