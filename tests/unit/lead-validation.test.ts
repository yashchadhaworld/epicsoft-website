import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { BUDGETS } from "@/lib/lead-options";
import { budgetBand, normalizePhone, validateDetails, validateLead } from "@/lib/lead-validation";

const SERVICES = ["saas-development", "custom-software-development", "not-sure"];

const VALID = {
  fullName: "  Priya   Sharma ",
  email: "Priya.Sharma@Example.com",
  phoneCountry: "IN",
  phoneDialCode: "",
  phoneNumber: "98765 43210",
  service: "saas-development",
  description: "We need a subscription platform for a group of clinics.",
};

function errorsFor(input: Record<string, unknown>) {
  const result = validateLead(input, { formType: "enquiry", services: SERVICES });
  assert.equal(result.ok, false, "expected validation to fail");
  return result.ok ? {} : result.errors;
}

describe("validateLead", () => {
  test("accepts a complete enquiry and normalizes it", () => {
    const result = validateLead(VALID, { formType: "quote", services: SERVICES });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.formType, "quote");
    assert.equal(result.value.fullName, "Priya Sharma");
    assert.equal(result.value.email, "priya.sharma@example.com");
    assert.equal(result.value.phone, "+919876543210");
    assert.equal(result.value.phoneCountry, "IN");
    assert.equal(result.value.company, null);
    assert.equal(result.value.budget, null);
  });

  test("requires only name, phone and email", () => {
    const errors = errorsFor({});
    assert.deepEqual(Object.keys(errors).sort(), ["email", "fullName", "phoneNumber"]);
  });

  test("accepts contact details alone (step 1 of the form)", () => {
    const result = validateLead(
      { fullName: "Sam Lee", email: "sam@example.com", phoneCountry: "US", phoneNumber: "609 555 0123" },
      { formType: "quote", services: SERVICES },
    );
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.service, null);
    assert.equal(result.value.description, null);
    assert.equal(result.value.phone, "+16095550123");
  });

  test("keeps the page's service only when it is offered", () => {
    const known = validateLead(VALID, { formType: "enquiry", services: SERVICES });
    assert.equal(known.ok && known.value.service, "saas-development");
    const unknown = validateLead({ ...VALID, service: "blockchain-development" }, { formType: "enquiry", services: SERVICES });
    assert.equal(unknown.ok, true, "an unknown service is dropped, not shown as an error the visitor can't fix");
    assert.equal(unknown.ok && unknown.value.service, null);
  });

  test("accepts every budget range from the brief and nothing else", () => {
    for (const option of BUDGETS) {
      const result = validateLead({ ...VALID, budget: option.value }, { formType: "quote", services: SERVICES });
      assert.equal(result.ok, true, option.value);
    }
    assert.ok(errorsFor({ ...VALID, budget: "1000000" }).budget);
  });

  test("rejects invalid email addresses", () => {
    for (const email of ["name@", "name@example", "name example@test.com", "<x>@example.com", "a@b.c"]) {
      assert.ok(errorsFor({ ...VALID, email }).email, email);
    }
  });

  test("rejects links and markup in the name", () => {
    assert.ok(errorsFor({ ...VALID, fullName: "Visit www.spam.example" }).fullName);
    assert.ok(errorsFor({ ...VALID, fullName: "<b>Bold</b>" }).fullName);
  });

  test("checks the description when one is given", () => {
    assert.ok(errorsFor({ ...VALID, description: "Too short" }).description);
    assert.ok(errorsFor({ ...VALID, description: "x".repeat(2001) }).description);
    const links = "See https://a.example https://b.example https://c.example https://d.example";
    assert.ok(errorsFor({ ...VALID, description: links }).description);
  });

  test("strips control characters and ignores non-string values", () => {
    const result = validateLead(
      { ...VALID, fullName: "Ana\u0000 Ruiz", company: 42, budget: ["under-2500"] },
      { formType: "enquiry", services: SERVICES },
    );
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.fullName, "Ana Ruiz");
    assert.equal(result.value.company, null);
    assert.equal(result.value.budget, null);
  });
});

describe("normalizePhone", () => {
  const cases: [string, string, string, string | null][] = [
    ["US", "", "(609) 555-0123", "+16095550123"],
    ["US", "", "1 609 555 0123", "+16095550123"],
    ["GB", "", "07700 900123", "+447700900123"],
    ["IN", "", "98765 43210", "+919876543210"],
    // Indian mobile numbers can begin with 91; they must not be mistaken for a country code.
    ["IN", "", "91234 56789", "+919123456789"],
    ["IN", "", "91 98765 43210", "+919876543210"],
    ["US", "", "+44 7700 900123", "+447700900123"],
    ["IN", "", "0044 7700 900123", "+447700900123"],
    ["OTHER", "+353", "085 123 4567", "+353851234567"],
    ["US", "", "12345", null],
    ["US", "", "1234567890123456", null],
    ["ZZ", "", "6095550123", null],
    ["OTHER", "", "6095550123", null],
  ];
  for (const [country, dial, number, expected] of cases) {
    test(`${country} ${dial} "${number}" → ${expected}`, () => {
      assert.equal(normalizePhone(country, dial, number), expected);
    });
  }
});

describe("validateDetails (step 2)", () => {
  test("requires at least one detail", () => {
    const result = validateDetails({});
    assert.equal(result.ok, false);
    if (!result.ok) assert.ok(result.errors.description);
  });

  test("accepts a project description, budget and company", () => {
    const result = validateDetails({ description: "A booking system for our three clinics.", budget: "10000-25000", company: "Acme Health" });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.description, "A booking system for our three clinics.");
    assert.equal(result.value.budget, "10000-25000");
    assert.equal(result.value.company, "Acme Health");
  });

  test("accepts a single valid detail", () => {
    const result = validateDetails({ budget: "need-estimate" });
    assert.equal(result.ok, true);
    if (result.ok) assert.equal(result.value.description, null);
  });

  test("rejects a description that is too short", () => {
    const result = validateDetails({ description: "App" });
    assert.equal(result.ok, false);
  });

  test("rejects options that are not in the lists", () => {
    const result = validateDetails({ budget: "cheap", projectType: "other" });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.ok(result.errors.budget);
      assert.ok(result.errors.projectType);
    }
  });
});

describe("budgetBand", () => {
  test("groups budgets into coarse, non-personal bands", () => {
    assert.equal(budgetBand(undefined), undefined);
    assert.equal(budgetBand("need-estimate"), "unknown");
    assert.equal(budgetBand("under-2500"), "small");
    assert.equal(budgetBand("10000-25000"), "medium");
    assert.equal(budgetBand("over-50000"), "large");
  });
});
