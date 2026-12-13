#!/usr/bin/env node
// Creates (or resets) an admin dashboard account.
//
//   npm run admin:create -- --email you@company.com --name "Your Name" [--role admin|sales|editor]
//
// Password: set ADMIN_PASSWORD (12+ characters) in the environment, or leave it
// unset to generate a strong temporary password. Temporary passwords must be
// changed at first sign-in.
import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import postgres from "postgres";

// Load .env.local / .env when present (Node 20.12+), so the same settings as `next dev` apply.
const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile?.(path.join(projectRoot, file));
  } catch {
    // The file is optional: environment variables can also be set in the shell.
  }
}

const scrypt = promisify(scryptCallback);

function arg(name) {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 ? process.argv[index + 1] : undefined;
}

// Must match src/lib/password.ts
async function hashPassword(password) {
  const N = 16384, r = 8, p = 1;
  const salt = randomBytes(16);
  const key = await scrypt(password.normalize("NFKC"), salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 });
  return `scrypt$${N}$${r}$${p}$${salt.toString("base64url")}$${Buffer.from(key).toString("base64url")}`;
}

const url = process.env.DATABASE_URL;
const email = (arg("email") || "").trim().toLowerCase();
const name = (arg("name") || "").trim();
const role = (arg("role") || "admin").trim();

if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) {
  console.error('Usage: npm run admin:create -- --email you@company.com --name "Your Name" [--role admin|sales|editor]');
  process.exit(1);
}
if (!["admin", "sales", "editor"].includes(role)) {
  console.error("Role must be admin, sales or editor.");
  process.exit(1);
}

let password = process.env.ADMIN_PASSWORD || "";
let temporary = false;
if (password && password.length < 12) {
  console.error("ADMIN_PASSWORD must be at least 12 characters.");
  process.exit(1);
}
if (!password) {
  password = randomBytes(15).toString("base64url");
  temporary = true;
}

const ssl = process.env.DATABASE_SSL === "disable" || /localhost|127\.0\.0\.1/.test(url) ? false : "require";
const sql = postgres(url, { ssl, max: 1, prepare: false });

try {
  const hash = await hashPassword(password);
  const existing = await sql.unsafe("select id from admin_users where lower(email) = $1", [email]);
  if (existing.length) {
    await sql.unsafe(
      "update admin_users set name = $2, role = $3, password_hash = $4, is_active = true, must_change_password = $5, updated_at = now() where id = $1",
      [existing[0].id, name, role, hash, temporary],
    );
    console.log(`Updated ${email} (${role}).`);
  } else {
    await sql.unsafe(
      "insert into admin_users (email, name, role, password_hash, must_change_password) values ($1, $2, $3, $4, $5)",
      [email, name, role, hash, temporary],
    );
    console.log(`Created ${email} (${role}).`);
  }
  if (temporary) {
    console.log(`Temporary password: ${password}`);
    console.log("You will be asked to change it after signing in at /admin/login.");
  }
} catch (error) {
  console.error("Could not create the admin user:", error.message);
  process.exitCode = 1;
} finally {
  await sql.end({ timeout: 5 });
}
