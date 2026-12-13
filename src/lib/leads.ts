import "server-only";
import { query, toIso, toNum, toStr, type Row } from "./db";
import type { DetailsInput, NormalizedLead } from "./lead-validation";
import { leadReference, randomToken, sha256Hex } from "./security";

export const LEAD_STATUS_VALUES = [
  "new",
  "contacted",
  "consultation_scheduled",
  "qualified",
  "proposal_sent",
  "negotiation",
  "converted",
  "closed",
] as const;
export type LeadStatus = (typeof LEAD_STATUS_VALUES)[number];

export interface LeadMeta {
  channel: string;
  pagePath: string | null;
  landingPage: string | null;
  referrer: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  gclid: string | null;
  gbraid: string | null;
  wbraid: string | null;
  gaClientId: string | null;
  consentAnalytics: boolean;
  consentMarketing: boolean;
  ipHash: string | null;
  userAgent: string | null;
}

export interface LeadRecord extends LeadMeta {
  id: string;
  reference: string;
  createdAt: string;
  updatedAt: string;
  status: LeadStatus;
  assignedTo: string | null;
  assignedName: string | null;
  formType: string;
  fullName: string;
  email: string;
  phone: string;
  phoneCountry: string;
  service: string;
  description: string;
  company: string;
  budget: string;
  timeline: string;
  projectType: string;
  consultationMethod: string;
  detailsAddedAt: string | null;
  dealValue: number | null;
  currency: string;
  qualifiedAt: string | null;
  convertedAt: string | null;
  closedReason: string;
}

const LEAD_COLUMNS = `l.id, l.reference, l.created_at, l.updated_at, l.status, l.assigned_to, u.name as assigned_name,
  l.form_type, l.channel, l.full_name, l.email, l.phone, l.phone_country, l.service, l.description, l.company, l.budget,
  l.timeline, l.project_type, l.consultation_method, l.details_added_at, l.page_path, l.landing_page, l.referrer,
  l.utm_source, l.utm_medium, l.utm_campaign, l.utm_term, l.utm_content, l.gclid, l.gbraid, l.wbraid, l.ga_client_id,
  l.consent_analytics, l.consent_marketing, l.ip_hash, l.user_agent, l.deal_value, l.currency, l.qualified_at,
  l.converted_at, l.closed_reason`;

const nullable = (value: unknown) => (value === null || value === undefined || value === "" ? null : toStr(value));

function mapLead(row: Row): LeadRecord {
  return {
    id: toStr(row.id),
    reference: toStr(row.reference),
    createdAt: toIso(row.created_at) ?? "",
    updatedAt: toIso(row.updated_at) ?? "",
    status: toStr(row.status) as LeadStatus,
    assignedTo: nullable(row.assigned_to),
    assignedName: nullable(row.assigned_name),
    formType: toStr(row.form_type),
    channel: toStr(row.channel),
    fullName: toStr(row.full_name),
    email: toStr(row.email),
    phone: toStr(row.phone),
    phoneCountry: toStr(row.phone_country),
    service: toStr(row.service),
    description: toStr(row.description),
    company: toStr(row.company),
    budget: toStr(row.budget),
    timeline: toStr(row.timeline),
    projectType: toStr(row.project_type),
    consultationMethod: toStr(row.consultation_method),
    detailsAddedAt: toIso(row.details_added_at),
    pagePath: nullable(row.page_path),
    landingPage: nullable(row.landing_page),
    referrer: nullable(row.referrer),
    utmSource: nullable(row.utm_source),
    utmMedium: nullable(row.utm_medium),
    utmCampaign: nullable(row.utm_campaign),
    utmTerm: nullable(row.utm_term),
    utmContent: nullable(row.utm_content),
    gclid: nullable(row.gclid),
    gbraid: nullable(row.gbraid),
    wbraid: nullable(row.wbraid),
    gaClientId: nullable(row.ga_client_id),
    consentAnalytics: Boolean(row.consent_analytics),
    consentMarketing: Boolean(row.consent_marketing),
    ipHash: nullable(row.ip_hash),
    userAgent: nullable(row.user_agent),
    dealValue: toNum(row.deal_value),
    currency: toStr(row.currency) || "USD",
    qualifiedAt: toIso(row.qualified_at),
    convertedAt: toIso(row.converted_at),
    closedReason: toStr(row.closed_reason),
  };
}

function isUniqueViolation(error: unknown): boolean {
  const e = error as { code?: string; message?: string };
  return e?.code === "23505" || /duplicate key/i.test(e?.message ?? "");
}

/** Saves a new lead and its "created" event in one statement. Returns the details token for the optional second step. */
export async function createLead(
  lead: NormalizedLead | (Omit<NormalizedLead, "formType"> & { formType: "manual" }),
  meta: LeadMeta,
  actorId: string | null = null,
): Promise<{ id: string; reference: string; detailsToken: string | null }> {
  const detailsToken = lead.formType === "manual" ? null : randomToken();
  for (let attempt = 0; attempt < 3; attempt++) {
    const reference = leadReference();
    try {
      const rows = await query(
        `with new_lead as (
           insert into leads (reference, form_type, channel, full_name, email, phone, phone_country, service, description,
             company, budget, timeline, project_type, consultation_method, details_token_hash, details_token_expires_at,
             page_path, landing_page, referrer, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
             gclid, gbraid, wbraid, ga_client_id, consent_analytics, consent_marketing, ip_hash, user_agent)
           values ($1::text, $2::text, $3::text, $4::text, $5::text, $6::text, $7::text, $8::text, $9::text,
             $10::text, $11::text, $12::text, $13::text, $14::text, $15::text,
             case when $15::text is null then null else now() + interval '2 hours' end,
             $16::text, $17::text, $18::text, $19::text, $20::text, $21::text, $22::text, $23::text,
             $24::text, $25::text, $26::text, $27::text, $28::boolean, $29::boolean, $30::text, $31::text)
           returning id, reference
         ),
         created as (
           insert into lead_events (lead_id, actor_id, type, data)
           select id, $32::uuid, 'created', jsonb_build_object('channel', $3::text, 'formType', $2::text) from new_lead
         )
         select id, reference from new_lead`,
        [
          reference,
          lead.formType,
          meta.channel,
          lead.fullName,
          lead.email || null,
          lead.phone || null,
          lead.phoneCountry || null,
          lead.service || null,
          lead.description || null,
          lead.company,
          lead.budget,
          lead.timeline,
          lead.projectType,
          lead.consultationMethod,
          detailsToken ? sha256Hex(detailsToken) : null,
          meta.pagePath,
          meta.landingPage,
          meta.referrer,
          meta.utmSource,
          meta.utmMedium,
          meta.utmCampaign,
          meta.utmTerm,
          meta.utmContent,
          meta.gclid,
          meta.gbraid,
          meta.wbraid,
          meta.gaClientId,
          meta.consentAnalytics,
          meta.consentMarketing,
          meta.ipHash,
          meta.userAgent,
          actorId,
        ],
      );
      return { id: toStr(rows[0].id), reference: toStr(rows[0].reference), detailsToken };
    } catch (error) {
      if (isUniqueViolation(error) && attempt < 2) continue;
      throw error;
    }
  }
  throw new Error("Could not allocate a lead reference");
}

/** Adds optional qualification details using the short-lived token returned after the first step. */
export async function addLeadDetails(
  token: string,
  details: DetailsInput,
): Promise<{ id: string; reference: string; fullName: string; email: string; phone: string } | null> {
  const rows = await query(
    `with updated as (
       update leads set
         company = coalesce($2::text, company),
         budget = coalesce($3::text, budget),
         timeline = coalesce($4::text, timeline),
         project_type = coalesce($5::text, project_type),
         consultation_method = coalesce($6::text, consultation_method),
         description = coalesce($7::text, description),
         details_added_at = now(),
         details_token_hash = null,
         details_token_expires_at = null,
         updated_at = now()
       where details_token_hash = $1::text and details_token_expires_at > now()
       returning id, reference, full_name, email, phone
     ),
     logged as (
       insert into lead_events (lead_id, type, data)
       select id, 'details_added', '{}'::jsonb from updated
     )
     select id, reference, full_name, email, phone from updated`,
    [sha256Hex(token), details.company, details.budget, details.timeline, details.projectType, details.consultationMethod, details.description],
  );
  const row = rows[0];
  return row
    ? { id: toStr(row.id), reference: toStr(row.reference), fullName: toStr(row.full_name), email: toStr(row.email), phone: toStr(row.phone) }
    : null;
}

export async function addLeadEvent(leadId: string, type: string, data: Record<string, unknown> = {}, actorId: string | null = null) {
  await query(
    "insert into lead_events (lead_id, actor_id, type, data) values ($1::uuid, $2::uuid, $3::text, $4::jsonb)",
    [leadId, actorId, type, JSON.stringify(data)],
  );
}

/* ── Admin queries ──────────────────────────────────────────────────────── */

export interface LeadFilters {
  status?: string;
  service?: string;
  source?: string;
  campaign?: string;
  budget?: string;
  assigned?: string;
  q?: string;
  from?: string;
  to?: string;
}

function buildWhere(filters: LeadFilters): { sql: string; params: unknown[] } {
  const where: string[] = [];
  const params: unknown[] = [];
  const add = (fragment: (n: number) => string, value: unknown) => {
    params.push(value);
    where.push(fragment(params.length));
  };
  if (filters.status) add((n) => `l.status = $${n}::text`, filters.status);
  if (filters.service) add((n) => `l.service = $${n}::text`, filters.service);
  if (filters.budget) add((n) => `l.budget = $${n}::text`, filters.budget);
  if (filters.source) add((n) => `(l.utm_source = $${n}::text or (l.utm_source is null and l.channel = $${n}::text))`, filters.source);
  if (filters.campaign) add((n) => `l.utm_campaign ilike $${n}::text`, `%${escapeLike(filters.campaign)}%`);
  if (filters.assigned === "unassigned") where.push("l.assigned_to is null");
  else if (filters.assigned && /^[0-9a-f-]{36}$/i.test(filters.assigned)) add((n) => `l.assigned_to = $${n}::uuid`, filters.assigned);
  if (filters.from && /^\d{4}-\d{2}-\d{2}$/.test(filters.from)) add((n) => `l.created_at >= $${n}::date`, filters.from);
  if (filters.to && /^\d{4}-\d{2}-\d{2}$/.test(filters.to)) add((n) => `l.created_at < ($${n}::date + 1)`, filters.to);
  if (filters.q) {
    params.push(`%${escapeLike(filters.q.trim())}%`);
    const n = params.length;
    where.push(`(l.full_name ilike $${n} or l.email ilike $${n} or l.company ilike $${n} or l.reference ilike $${n} or l.phone ilike $${n})`);
  }
  return { sql: where.length ? `where ${where.join(" and ")}` : "", params };
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function listLeads(filters: LeadFilters, page = 1, pageSize = 50): Promise<{ leads: LeadRecord[]; total: number }> {
  const { sql, params } = buildWhere(filters);
  const offset = Math.max(0, (page - 1) * pageSize);
  const [rows, countRows] = await Promise.all([
    query(
      `select ${LEAD_COLUMNS} from leads l left join admin_users u on u.id = l.assigned_to ${sql}
       order by l.created_at desc limit $${params.length + 1}::int offset $${params.length + 2}::int`,
      [...params, pageSize, offset],
    ),
    query(`select count(*)::int as total from leads l ${sql}`, params),
  ]);
  return { leads: rows.map(mapLead), total: Number(countRows[0]?.total ?? 0) };
}

export async function exportLeads(filters: LeadFilters): Promise<LeadRecord[]> {
  const { sql, params } = buildWhere(filters);
  const rows = await query(
    `select ${LEAD_COLUMNS} from leads l left join admin_users u on u.id = l.assigned_to ${sql} order by l.created_at desc limit 20000`,
    params,
  );
  return rows.map(mapLead);
}

export async function getLead(id: string): Promise<LeadRecord | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const rows = await query(`select ${LEAD_COLUMNS} from leads l left join admin_users u on u.id = l.assigned_to where l.id = $1::uuid`, [id]);
  return rows[0] ? mapLead(rows[0]) : null;
}

export interface LeadEvent {
  id: string;
  createdAt: string;
  type: string;
  data: Record<string, unknown>;
  actorName: string | null;
}

export async function getLeadEvents(leadId: string): Promise<LeadEvent[]> {
  const rows = await query(
    `select e.id, e.created_at, e.type, e.data, u.name as actor_name
     from lead_events e left join admin_users u on u.id = e.actor_id
     where e.lead_id = $1::uuid order by e.created_at desc, e.id desc limit 200`,
    [leadId],
  );
  return rows.map((row) => ({
    id: toStr(row.id),
    createdAt: toIso(row.created_at) ?? "",
    type: toStr(row.type),
    data: (row.data && typeof row.data === "object" ? row.data : {}) as Record<string, unknown>,
    actorName: nullable(row.actor_name),
  }));
}

export async function updateLeadStatus(input: {
  id: string;
  status: LeadStatus;
  note: string | null;
  dealValue: number | null;
  actorId: string;
}): Promise<{ previous: string; lead: { id: string; service: string; formType: string; gaClientId: string | null } } | null> {
  const rows = await query(
    `with previous as (select status from leads where id = $1::uuid),
     updated as (
       update leads set
         status = $2::text,
         updated_at = now(),
         qualified_at = case when $2::text in ('qualified', 'proposal_sent', 'negotiation', 'converted') then coalesce(qualified_at, now()) else qualified_at end,
         converted_at = case when $2::text = 'converted' then coalesce(converted_at, now()) else converted_at end,
         closed_reason = case when $2::text = 'closed' then coalesce($3::text, closed_reason) else closed_reason end,
         deal_value = coalesce($4::numeric, deal_value)
       where id = $1::uuid
       returning id, service, form_type, ga_client_id
     ),
     logged as (
       insert into lead_events (lead_id, actor_id, type, data)
       select id, $5::uuid, 'status_changed',
         jsonb_build_object('from', (select status from previous), 'to', $2::text, 'note', $3::text)
       from updated
     )
     select updated.*, (select status from previous) as previous_status from updated`,
    [input.id, input.status, input.note, input.dealValue, input.actorId],
  );
  if (!rows[0]) return null;
  return {
    previous: toStr(rows[0].previous_status),
    lead: { id: toStr(rows[0].id), service: toStr(rows[0].service), formType: toStr(rows[0].form_type), gaClientId: nullable(rows[0].ga_client_id) },
  };
}

export async function assignLead(id: string, userId: string | null, actorId: string) {
  await query(
    `with updated as (
       update leads set assigned_to = $2::uuid, updated_at = now() where id = $1::uuid returning id
     )
     insert into lead_events (lead_id, actor_id, type, data)
     select id, $3::uuid, 'assigned',
       jsonb_build_object('to', coalesce((select name from admin_users where id = $2::uuid), 'Unassigned'))
     from updated`,
    [id, userId, actorId],
  );
}

export async function addLeadNote(id: string, note: string, actorId: string) {
  await addLeadEvent(id, "note", { text: note }, actorId);
  await query("update leads set updated_at = now() where id = $1::uuid", [id]);
}

/** Qualified or converted leads with a Google click ID, for offline conversion import. */
export async function offlineConversions(from: string, to: string) {
  const rows = await query(
    `select gclid, qualified_at, converted_at, deal_value, currency from leads
     where gclid is not null and (
       (qualified_at >= $1::date and qualified_at < ($2::date + 1)) or
       (converted_at >= $1::date and converted_at < ($2::date + 1))
     )
     order by coalesce(converted_at, qualified_at)`,
    [from, to],
  );
  return rows.map((row) => ({
    gclid: toStr(row.gclid),
    qualifiedAt: toIso(row.qualified_at),
    convertedAt: toIso(row.converted_at),
    dealValue: toNum(row.deal_value),
    currency: toStr(row.currency) || "USD",
  }));
}

export async function leadStats() {
  const [byStatus, totals, byService, bySource, recent] = await Promise.all([
    query("select status, count(*)::int as count from leads group by status"),
    query(
      `select
         count(*) filter (where created_at > now() - interval '7 days')::int as last7,
         count(*) filter (where created_at > now() - interval '30 days')::int as last30,
         count(*) filter (where status = 'new')::int as unhandled,
         count(*) filter (where qualified_at > now() - interval '30 days')::int as qualified30,
         count(*) filter (where converted_at > now() - interval '90 days')::int as converted90
       from leads`,
    ),
    query(
      `select coalesce(service, '') as key, count(*)::int as count from leads
       where created_at > now() - interval '90 days' group by 1 order by 2 desc limit 8`,
    ),
    query(
      `select coalesce(utm_source, channel) as key, count(*)::int as count from leads
       where created_at > now() - interval '90 days' group by 1 order by 2 desc limit 8`,
    ),
    query(`select ${LEAD_COLUMNS} from leads l left join admin_users u on u.id = l.assigned_to order by l.created_at desc limit 8`),
  ]);
  const t = totals[0] ?? {};
  return {
    byStatus: Object.fromEntries(byStatus.map((row) => [toStr(row.status), Number(row.count)])),
    last7: Number(t.last7 ?? 0),
    last30: Number(t.last30 ?? 0),
    unhandled: Number(t.unhandled ?? 0),
    qualified30: Number(t.qualified30 ?? 0),
    converted90: Number(t.converted90 ?? 0),
    byService: byService.map((row) => ({ key: toStr(row.key), count: Number(row.count) })),
    bySource: bySource.map((row) => ({ key: toStr(row.key), count: Number(row.count) })),
    recent: recent.map(mapLead),
  };
}
