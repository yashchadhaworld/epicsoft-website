import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { metaEventFor, sanitizeParams, track } from "@/lib/analytics";
import { DUMMY_HASH, hashPassword, passwordProblem, verifyPassword } from "@/lib/password";

describe("passwords", () => {
  test("hashes with scrypt and verifies", async () => {
    const hash = await hashPassword("correct horse battery staple");
    assert.match(hash, /^scrypt\$16384\$8\$1\$[\w-]+\$[\w-]+$/);
    assert.equal(await verifyPassword("correct horse battery staple", hash), true);
    assert.equal(await verifyPassword("correct horse battery stapler", hash), false);
  });

  test("uses a fresh salt for every hash", async () => {
    assert.notEqual(await hashPassword("same password here"), await hashPassword("same password here"));
  });

  test("normalizes Unicode so the same characters always match", async () => {
    const hash = await hashPassword("café au lait 2026");
    assert.equal(await verifyPassword("café au lait 2026", hash), true);
  });

  test("rejects malformed and dummy hashes", async () => {
    assert.equal(await verifyPassword("anything", "not-a-hash"), false);
    assert.equal(await verifyPassword("anything", "scrypt$1$2$3"), false);
    assert.equal(await verifyPassword("anything", DUMMY_HASH), false);
  });

  test("explains weak passwords", () => {
    assert.ok(passwordProblem("short"));
    assert.ok(passwordProblem("aaaaaaaaaaaaaaaa"));
    assert.equal(passwordProblem("a sensible pass phrase"), null);
  });
});

describe("analytics", () => {
  test("keeps only allow-listed, non-personal parameters", () => {
    const clean = sanitizeParams({
      form_type: "quote",
      service: "saas-development",
      budget_band: "medium",
      email: "lead@example.com",
      phone: "+1 609 555 0123",
      full_name: "Priya Sharma",
      description: "Our project",
    });
    assert.deepEqual(clean, { form_type: "quote", service: "saas-development", budget_band: "medium" });
  });

  test("drops values that look like email addresses or phone numbers, even under allowed keys", () => {
    const clean = sanitizeParams({ location: "lead@example.com", method: "+44 7700 900123", page_type: "service" });
    assert.deepEqual(clean, { page_type: "service" });
  });

  test("pushes sanitized events to the dataLayer", () => {
    const fakeWindow: { dataLayer?: unknown[] } = {};
    (globalThis as { window?: unknown }).window = fakeWindow;
    try {
      track("generate_lead", { form_type: "enquiry", service: "crm-development", email: "a@b.co" } as never);
      assert.deepEqual(fakeWindow.dataLayer, [{ event: "generate_lead", form_type: "enquiry", service: "crm-development" }]);
    } finally {
      delete (globalThis as { window?: unknown }).window;
    }
  });
});

describe("meta pixel events", () => {
  test("an enquiry becomes a Lead with only the form type and service", () => {
    const clean = sanitizeParams({ form_type: "quote", service: "saas-development", page_type: "service" });
    assert.deepEqual(metaEventFor("generate_lead", clean), ["Lead", { content_category: "quote", content_name: "saas-development" }]);
  });

  test("calls and messages become Contact, bookings become Schedule", () => {
    assert.deepEqual(metaEventFor("phone_click", {}), ["Contact", { content_name: "phone" }]);
    assert.deepEqual(metaEventFor("whatsapp_click", {}), ["Contact", { content_name: "whatsapp" }]);
    assert.deepEqual(metaEventFor("consultation_booked", {}), ["Schedule", {}]);
  });

  test("events Meta doesn't need are not sent, so nothing is double-counted", () => {
    assert.equal(metaEventFor("quote_requested", {}), null);
    assert.equal(metaEventFor("lead_details_added", { budget_band: "large" }), null);
  });
});
