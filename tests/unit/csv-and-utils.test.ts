import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { csvCell, googleAdsTime, toCsv } from "@/lib/csv";
import { mailtoHref, slugify, telHref, WHATSAPP_MESSAGE, whatsappHref } from "@/lib/utils";

describe("CSV export", () => {
  test("quotes cells containing commas, quotes and line breaks", () => {
    assert.equal(csvCell("plain"), "plain");
    assert.equal(csvCell("a,b"), '"a,b"');
    assert.equal(csvCell('say "hi"'), '"say ""hi"""');
    assert.equal(csvCell("line 1\nline 2"), '"line 1\nline 2"');
    assert.equal(csvCell(null), "");
    assert.equal(csvCell(undefined), "");
  });

  test("neutralizes spreadsheet formulas", () => {
    assert.equal(csvCell("=HYPERLINK(\"http://x\")"), "\"'=HYPERLINK(\"\"http://x\"\")\"");
    assert.equal(csvCell("+16095550123"), "'+16095550123");
    assert.equal(csvCell("@SUM(A1)"), "'@SUM(A1)");
    assert.equal(csvCell("-2+3"), "'-2+3");
  });

  test("joins rows with CRLF and ends with a newline", () => {
    assert.equal(toCsv([["a", "b"], [1, null]]), "a,b\r\n1,\r\n");
  });

  test("formats Google Ads conversion times in UTC", () => {
    assert.equal(googleAdsTime("2026-12-08T15:04:05.000Z"), "2026-12-08 15:04:05");
    assert.equal(googleAdsTime("2026-01-02T03:04:05+05:30"), "2026-01-01 21:34:05");
  });
});

describe("contact links", () => {
  test("phone links use the international number", () => {
    assert.equal(telHref("+1 (609) 555-0100"), "tel:+16095550100");
  });

  test("WhatsApp links carry the exact pre-filled message from the brief", () => {
    assert.equal(
      WHATSAPP_MESSAGE,
      "Hi, I'm interested in developing a software or SaaS platform. I'd like to discuss my project requirements.",
    );
    const href = whatsappHref("+91 98765 43210");
    assert.ok(href.startsWith("https://wa.me/919876543210?text="));
    assert.equal(decodeURIComponent(href.split("?text=")[1]), WHATSAPP_MESSAGE);
  });

  test("email links encode the subject", () => {
    assert.equal(mailtoHref("hello@example.com", "New project"), "mailto:hello@example.com?subject=New%20project");
    assert.equal(mailtoHref("hello@example.com"), "mailto:hello@example.com");
  });

  test("slugify produces URL-safe ids", () => {
    assert.equal(slugify("Single-tenant versus multi-tenant"), "single-tenant-versus-multi-tenant");
    assert.equal(slugify("Retail & eCommerce"), "retail-and-ecommerce");
    assert.equal(slugify("  Café — résumé  "), "cafe-resume");
  });
});
