"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SERVICES } from "@/content/catalog";
import { authenticate, createSession, destroySession, requireUser } from "@/lib/auth";
import { collectionByKey } from "@/lib/cms-collections";
import { createItem, deleteItem, updateItem } from "@/lib/cms";
import { query } from "@/lib/db";
import { LEAD_CHANNELS } from "@/lib/lead-options";
import { addLeadNote, assignLead, createLead, LEAD_STATUS_VALUES, updateLeadStatus, type LeadStatus } from "@/lib/leads";
import { postWebhook, sendGa4Event } from "@/lib/notify";
import { hashPassword, passwordProblem, verifyPassword } from "@/lib/password";
import type { Role } from "@/lib/permissions";
import { clientIp, hashIp } from "@/lib/security";
import { saveSetting, type PageOverride } from "@/lib/settings";
import { slugify } from "@/lib/utils";

export interface FormState {
  ok: boolean;
  message?: string;
  errors?: string[];
  values?: Record<string, string>;
}

function str(formData: FormData, key: string, max = 2000): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function formValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$") && !/password/i.test(key)) values[key] = value;
  }
  return values;
}

const UUID = /^[0-9a-f-]{36}$/i;

/* ── Session ───────────────────────────────────────────────────────────── */

export async function loginAction(formData: FormData) {
  const email = str(formData, "email", 254);
  const password = String(formData.get("password") ?? "").slice(0, 200);
  const h = await headers();
  const result = await authenticate(email, password, hashIp(clientIp(h)));
  if (!result.ok) redirect(`/admin/login?error=${result.reason}`);
  await createSession(result.user.id, h.get("user-agent"));
  redirect(result.user.mustChangePassword ? "/admin/account?first=1" : "/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

/* ── Leads ─────────────────────────────────────────────────────────────── */

const QUALIFIED = new Set(["qualified", "proposal_sent", "negotiation", "converted"]);

export async function updateLeadStatusAction(formData: FormData) {
  const user = await requireUser("manageLeads");
  const id = str(formData, "id", 40);
  const status = str(formData, "status", 40) as LeadStatus;
  if (!UUID.test(id) || !LEAD_STATUS_VALUES.includes(status)) redirect("/admin/leads?error=invalid");
  const note = str(formData, "note", 2000) || null;
  const rawValue = str(formData, "dealValue", 20).replace(/[^\d.]/g, "");
  const dealValue = rawValue ? Number(rawValue) : null;

  const result = await updateLeadStatus({
    id,
    status,
    note,
    dealValue: dealValue !== null && Number.isFinite(dealValue) ? dealValue : null,
    actorId: user.id,
  });
  if (!result) redirect("/admin/leads?error=notfound");

  if (result.previous !== status) {
    const params = { service: result.lead.service, form_type: result.lead.formType };
    if (QUALIFIED.has(status) && !QUALIFIED.has(result.previous)) await sendGa4Event(result.lead.gaClientId, "qualified_lead", params);
    if (status === "converted") await sendGa4Event(result.lead.gaClientId, "converted_lead", params);
    await postWebhook("lead.status_changed", { id, from: result.previous, to: status });
  }
  revalidatePath(`/admin/leads/${id}`);
  redirect(`/admin/leads/${id}?saved=status`);
}

export async function assignLeadAction(formData: FormData) {
  const user = await requireUser("assignLeads");
  const id = str(formData, "id", 40);
  const assignee = str(formData, "assignee", 40);
  if (!UUID.test(id)) redirect("/admin/leads?error=invalid");
  await assignLead(id, UUID.test(assignee) ? assignee : null, user.id);
  revalidatePath(`/admin/leads/${id}`);
  redirect(`/admin/leads/${id}?saved=assigned`);
}

export async function addNoteAction(formData: FormData) {
  const user = await requireUser("manageLeads");
  const id = str(formData, "id", 40);
  const note = str(formData, "note", 4000);
  if (!UUID.test(id)) redirect("/admin/leads?error=invalid");
  if (note) await addLeadNote(id, note, user.id);
  revalidatePath(`/admin/leads/${id}`);
  redirect(`/admin/leads/${id}?saved=note`);
}

/** Leads from phone calls, WhatsApp chats, email or referrals, so every enquiry is tracked in one place. */
export async function createManualLeadAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("createLeads");
  const values = formValues(formData);
  const errors: string[] = [];
  const fullName = str(formData, "fullName", 100);
  const email = str(formData, "email", 254).toLowerCase();
  const phoneRaw = str(formData, "phone", 40);
  const channel = str(formData, "channel", 20);
  const service = str(formData, "service", 80);
  const description = str(formData, "description", 4000);
  if (fullName.length < 2) errors.push("Enter the contact's name.");
  if (!email && !phoneRaw) errors.push("Add an email address or a phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("Enter a valid email address.");
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const phone = phoneDigits ? `+${phoneDigits}` : "";
  if (phoneRaw && (!phoneRaw.startsWith("+") || phoneDigits.length < 8 || phoneDigits.length > 15)) {
    errors.push("Enter the phone number with its country code, e.g. +1 609 555 0100.");
  }
  if (!LEAD_CHANNELS.some((c) => c.value === channel && c.value !== "web_form")) errors.push("Choose how this lead reached you.");
  if (service && service !== "not-sure" && !SERVICES.some((s) => s.slug === service)) errors.push("Choose a service from the list.");
  if (errors.length) return { ok: false, errors, values };

  const created = await createLead(
    {
      formType: "manual",
      fullName,
      email,
      phone,
      phoneCountry: "",
      service: service || "not-sure",
      description,
      company: str(formData, "company", 120) || null,
      budget: str(formData, "budget", 40) || null,
      timeline: null,
      projectType: null,
      consultationMethod: null,
    },
    {
      channel,
      pagePath: null,
      landingPage: null,
      referrer: null,
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmTerm: null,
      utmContent: null,
      gclid: str(formData, "gclid", 200) || null,
      gbraid: null,
      wbraid: null,
      gaClientId: null,
      consentAnalytics: false,
      consentMarketing: false,
      ipHash: null,
      userAgent: null,
    },
    user.id,
  );
  redirect(`/admin/leads/${created.id}?saved=created`);
}

/* ── Content collections ───────────────────────────────────────────────── */

export async function saveCmsItemAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("manageContent");
  const values = formValues(formData);
  const collection = str(formData, "collection", 60);
  const def = collectionByKey(collection);
  if (!def) return { ok: false, errors: ["Unknown collection."], values };
  const id = str(formData, "id", 40);
  const errors: string[] = [];
  const data: Record<string, string> = {};

  for (const field of def.fields) {
    const long = field.type === "markdown" || field.type === "textarea";
    const value = str(formData, `field_${field.name}`, long ? 60000 : 1000);
    if (field.required && !value) errors.push(`${field.label} is required.`);
    if (field.max && value.length > field.max) errors.push(`${field.label} must be ${field.max} characters or fewer.`);
    if (field.type === "url" && value && !/^https:\/\/[^\s]+$/i.test(value)) errors.push(`${field.label} must be a full https:// link.`);
    if (field.type === "date" && value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) errors.push(`${field.label} must be a date.`);
    if (value) data[field.name] = value;
  }

  let slug: string | null = null;
  if (def.hasSlug) {
    slug = slugify(str(formData, "slug", 80) || data[def.titleField] || "");
    if (!slug) errors.push("Add a URL slug.");
  }
  const status = str(formData, "status", 20) === "published" ? "published" : "draft";
  const verified = def.requiresVerification && formData.get("verified") === "on";
  if (def.requiresVerification && status === "published" && !verified) {
    errors.push("Tick the verification box to publish. Unverified items are never shown on the live site.");
  }
  const sortOrder = Math.max(-1000, Math.min(1000, Number(str(formData, "sortOrder", 6)) || 0));
  if (errors.length) return { ok: false, errors, values };

  try {
    if (UUID.test(id)) {
      await updateItem(id, { slug, data, status, verified, sortOrder, userId: user.id });
    } else {
      await createItem({ collection, slug, data, status, verified, sortOrder, userId: user.id });
    }
  } catch (error) {
    const message = (error as Error).message;
    return { ok: false, errors: [/duplicate key/i.test(message) ? "That URL slug is already used. Choose another." : "Could not save. Please try again."], values };
  }
  revalidatePath("/", "layout");
  redirect(`/admin/content/${collection}?saved=1`);
}

export async function deleteCmsItemAction(formData: FormData) {
  await requireUser("manageContent");
  const id = str(formData, "id", 40);
  const collection = str(formData, "collection", 60);
  if (UUID.test(id)) await deleteItem(id);
  revalidatePath("/", "layout");
  redirect(`/admin/content/${collection}?deleted=1`);
}

/* ── Page overrides and settings ───────────────────────────────────────── */

export async function savePageOverrideAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("managePages");
  const values = formValues(formData);
  const key = str(formData, "key", 120);
  if (!/^(home|service:[a-z0-9-]+|industry:[a-z0-9-]+)$/.test(key)) return { ok: false, errors: ["Unknown page."], values };
  const override: PageOverride = {
    hidden: key !== "home" && formData.get("hidden") === "on",
    seoTitle: str(formData, "seoTitle", 70) || undefined,
    metaDescription: str(formData, "metaDescription", 170) || undefined,
    heroHeadline: str(formData, "heroHeadline", 140) || undefined,
    heroSubheadline: str(formData, "heroSubheadline", 400) || undefined,
  };
  await saveSetting(`page:${key}`, override, user.id);
  revalidatePath("/", "layout");
  return { ok: true, message: "Saved. Changes appear on the live site within a few minutes.", values };
}

export async function saveContactSettingsAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("manageSettings");
  const values = formValues(formData);
  const errors: string[] = [];
  const phone = str(formData, "phone", 40);
  const whatsapp = str(formData, "whatsapp", 40);
  const email = str(formData, "email", 254);
  const bookingUrl = str(formData, "bookingUrl", 300);
  const intl = /^\+\d[\d\s().-]{6,20}$/;
  if (phone && !intl.test(phone)) errors.push("Enter the phone number in international format, starting with +.");
  if (whatsapp && !intl.test(whatsapp)) errors.push("Enter the WhatsApp number in international format, starting with +.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("Enter a valid email address.");
  if (bookingUrl && !/^https:\/\/\S+$/.test(bookingUrl)) errors.push("The booking link must start with https://.");
  if (errors.length) return { ok: false, errors, values };
  await saveSetting(
    "contact",
    { phone, whatsapp, email, hours: str(formData, "hours", 120), bookingUrl, responseTime: str(formData, "responseTime", 80) },
    user.id,
  );
  revalidatePath("/", "layout");
  return { ok: true, message: "Contact details saved. The website updates within a few minutes.", values };
}

/* ── Users ─────────────────────────────────────────────────────────────── */

const ROLE_VALUES: Role[] = ["admin", "sales", "editor"];

export async function createUserAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser("manageUsers");
  const values = formValues(formData);
  const name = str(formData, "name", 100);
  const email = str(formData, "email", 254).toLowerCase();
  const role = str(formData, "role", 20) as Role;
  const password = String(formData.get("password") ?? "");
  const errors: string[] = [];
  if (name.length < 2) errors.push("Enter the person's name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("Enter a valid email address.");
  if (!ROLE_VALUES.includes(role)) errors.push("Choose a role.");
  const problem = passwordProblem(password);
  if (problem) errors.push(`Temporary password: ${problem}`);
  if (errors.length) return { ok: false, errors, values };
  try {
    await query(
      "insert into admin_users (email, name, role, password_hash, must_change_password) values ($1::text, $2::text, $3::text, $4::text, true)",
      [email, name, role, await hashPassword(password)],
    );
  } catch (error) {
    return { ok: false, errors: [/duplicate key/i.test((error as Error).message) ? "An account with that email already exists." : "Could not create the account."], values };
  }
  revalidatePath("/admin/users");
  return { ok: true, message: `Account created for ${email}. Share the temporary password securely; they'll be asked to change it.`, values: {} };
}

export async function updateUserAction(formData: FormData) {
  const me = await requireUser("manageUsers");
  const id = str(formData, "id", 40);
  const role = str(formData, "role", 20) as Role;
  const active = formData.get("active") === "on";
  if (!UUID.test(id) || !ROLE_VALUES.includes(role)) redirect("/admin/users?error=invalid");
  if (id === me.id && (!active || role !== "admin")) redirect("/admin/users?error=self");
  await query("update admin_users set role = $2::text, is_active = $3::boolean, updated_at = now() where id = $1::uuid", [id, role, active]);
  if (!active) await query("delete from admin_sessions where user_id = $1::uuid", [id]);
  revalidatePath("/admin/users");
  redirect("/admin/users?saved=1");
}

export async function resetUserPasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser("manageUsers");
  const id = str(formData, "id", 40);
  const password = String(formData.get("password") ?? "");
  const problem = passwordProblem(password);
  if (!UUID.test(id)) return { ok: false, errors: ["Unknown user."] };
  if (problem) return { ok: false, errors: [problem] };
  await query("update admin_users set password_hash = $2::text, must_change_password = true, updated_at = now() where id = $1::uuid", [id, await hashPassword(password)]);
  await query("delete from admin_sessions where user_id = $1::uuid", [id]);
  return { ok: true, message: "Temporary password set. They'll be asked to change it at next sign-in." };
}

export async function changePasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");
  const rows = await query("select password_hash from admin_users where id = $1::uuid", [user.id]);
  if (!rows[0] || !(await verifyPassword(current, String(rows[0].password_hash)))) return { ok: false, errors: ["Your current password is incorrect."] };
  const problem = passwordProblem(next);
  if (problem) return { ok: false, errors: [problem] };
  if (next !== confirm) return { ok: false, errors: ["The new passwords don't match."] };
  if (next === current) return { ok: false, errors: ["Choose a password you haven't used here before."] };
  await query("update admin_users set password_hash = $2::text, must_change_password = false, updated_at = now() where id = $1::uuid", [user.id, await hashPassword(next)]);
  return { ok: true, message: "Password changed." };
}
