import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isDatabaseConfigured, query, toStr } from "./db";
import { DUMMY_HASH, verifyPassword } from "./password";
import { can, type Permission, type Role } from "./permissions";
import { rateLimit } from "./rate-limit";
import { randomToken, sha256Hex } from "./security";

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  mustChangePassword: boolean;
}

const SESSION_HOURS = 12;

function cookieName(): string {
  // __Host- cookies must be Secure and host-only; used in production (HTTPS).
  return process.env.NODE_ENV === "production" ? "__Host-epicsoft_admin" : "epicsoft_admin";
}

export async function createSession(userId: string, userAgent: string | null) {
  const token = randomToken(32);
  await query(
    `insert into admin_sessions (token_hash, user_id, expires_at, user_agent)
     values ($1::text, $2::uuid, now() + make_interval(hours => $3::int), $4::text)`,
    [sha256Hex(token), userId, SESSION_HOURS, userAgent?.slice(0, 300) ?? null],
  );
  await query("delete from admin_sessions where expires_at < now()");
  const jar = await cookies();
  jar.set(cookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(cookieName())?.value;
  if (token && isDatabaseConfigured()) {
    await query("delete from admin_sessions where token_hash = $1::text", [sha256Hex(token)]).catch(() => {});
  }
  jar.delete(cookieName());
}

export async function getCurrentUser(): Promise<AdminUser | null> {
  if (!isDatabaseConfigured()) return null;
  const jar = await cookies();
  const token = jar.get(cookieName())?.value;
  if (!token || token.length > 100) return null;
  try {
    const rows = await query(
      `select u.id, u.email, u.name, u.role, u.must_change_password
       from admin_sessions s join admin_users u on u.id = s.user_id
       where s.token_hash = $1::text and s.expires_at > now() and u.is_active = true`,
      [sha256Hex(token)],
    );
    const row = rows[0];
    if (!row) return null;
    return {
      id: toStr(row.id),
      email: toStr(row.email),
      name: toStr(row.name),
      role: toStr(row.role) as Role,
      mustChangePassword: Boolean(row.must_change_password),
    };
  } catch (error) {
    console.error("[auth] Session lookup failed:", (error as Error).message);
    return null;
  }
}

/** Use in admin pages and server actions. Redirects to sign-in, or to the dashboard if the role lacks permission. */
export async function requireUser(permission?: Permission): Promise<AdminUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  if (permission && !can(user.role, permission)) redirect("/admin?denied=1");
  return user;
}

export type LoginResult = { ok: true; user: AdminUser } | { ok: false; reason: "invalid" | "rate_limited" };

export async function authenticate(emailInput: string, password: string, ipHash: string): Promise<LoginResult> {
  const email = emailInput.trim().toLowerCase().slice(0, 254);
  const [byIp, byEmail] = await Promise.all([rateLimit(`login-ip:${ipHash}`, 20, 900), rateLimit(`login-email:${sha256Hex(email)}`, 8, 900)]);
  if (!byIp.allowed || !byEmail.allowed) return { ok: false, reason: "rate_limited" };

  const rows = await query(
    "select id, email, name, role, password_hash, must_change_password, is_active from admin_users where lower(email) = $1::text",
    [email],
  );
  const row = rows[0];
  const valid = await verifyPassword(password, row ? toStr(row.password_hash) : DUMMY_HASH);
  if (!row || !valid || !row.is_active) return { ok: false, reason: "invalid" };

  await query("update admin_users set last_login_at = now() where id = $1::uuid", [row.id]);
  return {
    ok: true,
    user: {
      id: toStr(row.id),
      email: toStr(row.email),
      name: toStr(row.name),
      role: toStr(row.role) as Role,
      mustChangePassword: Boolean(row.must_change_password),
    },
  };
}
