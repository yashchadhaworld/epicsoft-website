/**
 * Database tests for the lead pipeline. They run the real SQL against a scratch
 * PostgreSQL database and are skipped unless TEST_DATABASE_URL is set:
 *
 *   createdb epicsoft_test
 *   DATABASE_URL=postgres://…/epicsoft_test npm run db:migrate
 *   TEST_DATABASE_URL=postgres://…/epicsoft_test npm run test:server
 *
 * Never point TEST_DATABASE_URL at the production database: the tests insert
 * and delete rows.
 */
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { query } from "@/lib/db";
import type { NormalizedLead } from "@/lib/lead-validation";
import {
  addLeadDetails,
  addLeadNote,
  assignLead,
  createLead,
  exportLeads,
  getLead,
  getLeadEvents,
  leadStats,
  listLeads,
  offlineConversions,
  updateLeadStatus,
  type LeadMeta,
} from "@/lib/leads";
import { rateLimit } from "@/lib/rate-limit";

const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;
const skip = url ? false : "set TEST_DATABASE_URL to run the database tests";

const RUN = `t${Date.now().toString(36)}`;
const EMAIL_DOMAIN = `${RUN}.example.com`;

function lead(overrides: Partial<NormalizedLead> = {}): NormalizedLead {
  return {
    formType: "enquiry",
    fullName: "Test Person",
    email: `person@${EMAIL_DOMAIN}`,
    phone: "+16095550123",
    phoneCountry: "US",
    service: "saas-development",
    description: "A subscription platform for clinics.",
    company: null,
    budget: null,
    timeline: null,
    projectType: null,
    consultationMethod: null,
    ...overrides,
  };
}

function meta(overrides: Partial<LeadMeta> = {}): LeadMeta {
  return {
    channel: "web_form",
    pagePath: "/saas-development",
    landingPage: "/saas-development?utm_source=google",
    referrer: null,
    utmSource: "google",
    utmMedium: "cpc",
    utmCampaign: `saas-${RUN}`,
    utmTerm: "saas development company",
    utmContent: null,
    gclid: `gclid-${RUN}`,
    gbraid: null,
    wbraid: null,
    gaClientId: "123456789.987654321",
    consentAnalytics: true,
    consentMarketing: true,
    ipHash: "0".repeat(32),
    userAgent: "node-test",
    ...overrides,
  };
}

// A window around "now" that holds whatever time zone the database uses.
const day = (offset: number) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
const [yesterday, tomorrow] = [day(-1), day(1)];
let adminId = "";

describe("lead pipeline (database)", { skip }, () => {
  before(async () => {
    const rows = await query(
      `insert into admin_users (email, name, role, password_hash) values ($1::text, $2::text, 'sales', 'scrypt$test') returning id`,
      [`sales@${EMAIL_DOMAIN}`, `Sales ${RUN}`],
    );
    adminId = String(rows[0].id);
  });

  after(async () => {
    await query("delete from leads where email like $1::text", [`%@${EMAIL_DOMAIN}`]);
    await query("delete from admin_users where email like $1::text", [`%@${EMAIL_DOMAIN}`]);
    await query("delete from rate_limit_hits where bucket like $1::text", [`${RUN}:%`]);
  });

  test("stores an enquiry with its attribution and a created event", async () => {
    const created = await createLead(lead({ company: `Clinic Group ${RUN}` }), meta());
    assert.match(created.reference, /^EPS-[0-9A-HJKMNP-TV-Z]{6}$/);
    assert.ok(created.detailsToken && created.detailsToken.length >= 40);

    const saved = await getLead(created.id);
    assert.ok(saved);
    assert.equal(saved.status, "new");
    assert.equal(saved.email, `person@${EMAIL_DOMAIN}`);
    assert.equal(saved.phone, "+16095550123");
    assert.equal(saved.utmCampaign, `saas-${RUN}`);
    assert.equal(saved.gclid, `gclid-${RUN}`);
    assert.equal(saved.consentMarketing, true);
    assert.equal(saved.currency, "USD");

    const events = await getLeadEvents(created.id);
    assert.deepEqual(events.map((e) => e.type), ["created"]);
    assert.deepEqual(events[0].data, { channel: "web_form", formType: "enquiry" });
  });

  test("adds qualification details once, with a valid token only", async () => {
    const created = await createLead(lead(), meta({ gclid: null }));
    const token = created.detailsToken as string;
    const none = { description: null, company: null, budget: null, timeline: null, projectType: null, consultationMethod: null };
    assert.equal(await addLeadDetails("wrong-token-".padEnd(43, "x"), { ...none, company: "X" }), null);

    const details = { ...none, description: "Online booking for three clinics, with reminders.", company: "Acme Health", budget: "25000-50000" };
    const updated = await addLeadDetails(token, details);
    assert.deepEqual(updated, { id: created.id, reference: created.reference, fullName: "Test Person", email: `person@${EMAIL_DOMAIN}`, phone: "+16095550123" });

    const saved = await getLead(created.id);
    assert.equal(saved?.description, "Online booking for three clinics, with reminders.");
    assert.equal(saved?.company, "Acme Health");
    assert.equal(saved?.budget, "25000-50000");
    assert.ok(saved?.detailsAddedAt);
    assert.equal(await addLeadDetails(token, details), null, "the token works only once");
  });

  test("rejects expired details tokens", async () => {
    const created = await createLead(lead(), meta({ gclid: null }));
    await query("update leads set details_token_expires_at = now() - interval '1 minute' where id = $1::uuid", [created.id]);
    const result = await addLeadDetails(created.detailsToken as string, {
      description: null,
      company: "Late Co",
      budget: null,
      timeline: null,
      projectType: null,
      consultationMethod: null,
    });
    assert.equal(result, null);
  });

  test("stores an enquiry with contact details only (step 1)", async () => {
    const created = await createLead(lead({ email: `step1@${EMAIL_DOMAIN}`, service: null, description: null }), meta({ gclid: null }));
    const saved = await getLead(created.id);
    assert.equal(saved?.service, "");
    assert.equal(saved?.description, "");
    assert.ok(created.detailsToken, "step 2 can still add the project details");
  });

  test("manual leads have no details token", async () => {
    const created = await createLead({ ...lead({ email: `walkin@${EMAIL_DOMAIN}` }), formType: "manual" }, meta({ channel: "phone", gclid: null }), adminId);
    assert.equal(created.detailsToken, null);
    const events = await getLeadEvents(created.id);
    assert.equal(events[0].actorName, `Sales ${RUN}`);
  });

  test("filters and searches leads", async () => {
    await createLead(lead({ fullName: "Searchable 100% Name", email: `search@${EMAIL_DOMAIN}`, budget: "over-50000" }), meta({ gclid: null }));
    const byCampaign = await listLeads({ campaign: `saas-${RUN}` });
    assert.ok(byCampaign.total >= 3);
    assert.equal(byCampaign.leads.length, byCampaign.total);

    const byQuery = await listLeads({ q: "100% Name", campaign: `saas-${RUN}` });
    assert.deepEqual(byQuery.leads.map((l) => l.email), [`search@${EMAIL_DOMAIN}`]);

    const wildcard = await listLeads({ q: `%${RUN}_%` });
    assert.equal(wildcard.total, 0, "LIKE wildcards in a search are treated as text");

    const byBudget = await listLeads({ budget: "over-50000", campaign: `saas-${RUN}` });
    assert.equal(byBudget.total, 1);

    const byDate = await listLeads({ campaign: `saas-${RUN}`, from: yesterday, to: tomorrow });
    assert.equal(byDate.total, byCampaign.total);

    const paged = await listLeads({ campaign: `saas-${RUN}` }, 2, 1);
    assert.equal(paged.leads.length, 1);
    assert.equal(paged.total, byCampaign.total);

    const exported = await exportLeads({ campaign: `saas-${RUN}` });
    assert.equal(exported.length, byCampaign.total);
  });

  test("records status changes, qualification and conversion", async () => {
    const created = await createLead(lead({ email: `qualified@${EMAIL_DOMAIN}` }), meta());
    const qualified = await updateLeadStatus({ id: created.id, status: "qualified", note: "Budget confirmed", dealValue: null, actorId: adminId });
    assert.equal(qualified?.previous, "new");
    assert.equal(qualified?.lead.gaClientId, "123456789.987654321");

    let saved = await getLead(created.id);
    assert.equal(saved?.status, "qualified");
    const qualifiedAt = saved?.qualifiedAt;
    assert.ok(qualifiedAt);

    await updateLeadStatus({ id: created.id, status: "converted", note: null, dealValue: 18500, actorId: adminId });
    saved = await getLead(created.id);
    assert.equal(saved?.status, "converted");
    assert.equal(saved?.dealValue, 18500);
    assert.equal(saved?.qualifiedAt, qualifiedAt, "the first qualification time is kept");
    assert.ok(saved?.convertedAt);

    const events = await getLeadEvents(created.id);
    const changes = events.filter((e) => e.type === "status_changed").map((e) => [e.data.from, e.data.to]);
    assert.deepEqual(changes, [
      ["qualified", "converted"],
      ["new", "qualified"],
    ]);

    const conversions = await offlineConversions(yesterday, tomorrow);
    const mine = conversions.find((c) => c.gclid === `gclid-${RUN}` && c.convertedAt);
    assert.ok(mine, "converted lead with a click ID is exported for Google Ads");
    assert.equal(mine.dealValue, 18500);

    assert.equal(await updateLeadStatus({ id: "00000000-0000-0000-0000-000000000000", status: "closed", note: null, dealValue: null, actorId: adminId }), null);
  });

  test("assigns leads and keeps notes in the history", async () => {
    const created = await createLead(lead({ email: `assigned@${EMAIL_DOMAIN}` }), meta({ gclid: null }));
    await assignLead(created.id, adminId, adminId);
    await addLeadNote(created.id, "Called, left a voicemail.", adminId);
    const saved = await getLead(created.id);
    assert.equal(saved?.assignedTo, adminId);
    assert.equal(saved?.assignedName, `Sales ${RUN}`);
    const mine = await listLeads({ assigned: adminId });
    assert.ok(mine.leads.some((l) => l.id === created.id));
    const events = await getLeadEvents(created.id);
    assert.deepEqual(events.slice(0, 2).map((e) => e.type).sort(), ["assigned", "note"]);
    assert.ok(events.some((e) => e.type === "note" && e.data.text === "Called, left a voicemail."));
  });

  test("summarizes leads for the dashboard", async () => {
    const stats = await leadStats();
    assert.ok(stats.last7 >= 5);
    assert.ok(stats.byStatus.new >= 1);
    assert.ok(stats.byService.some((s) => s.key === "saas-development"));
    assert.ok(stats.recent.length > 0);
  });

  test("shares the rate limit across server instances", async () => {
    const bucket = `${RUN}:lead`;
    await query("insert into rate_limit_hits (bucket) values ($1::text), ($1::text)", [bucket]);
    const result = await rateLimit(bucket, 2, 600);
    assert.equal(result.allowed, false);
    assert.equal(result.count, 3);
  });
});
