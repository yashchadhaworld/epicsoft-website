#!/usr/bin/env node
// Applies db/schema.sql to the database in DATABASE_URL.
// Usage: DATABASE_URL=postgres://... npm run db:migrate
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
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

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Add it to your environment or .env.local first.");
  process.exit(1);
}

const schemaPath = path.join(projectRoot, "db", "schema.sql");
const text = await readFile(schemaPath, "utf8");

// Split into statements: strip line comments, split on semicolons at line ends.
const statements = text
  .split("\n")
  .filter((line) => !line.trim().startsWith("--"))
  .join("\n")
  .split(/;\s*(?:\n|$)/)
  .map((s) => s.trim())
  .filter(Boolean);

const ssl = process.env.DATABASE_SSL === "disable" || /localhost|127\.0\.0\.1/.test(url) ? false : "require";
const sql = postgres(url, { ssl, max: 1, prepare: false, onnotice: () => {} });

try {
  for (const statement of statements) {
    await sql.unsafe(statement);
  }
  console.log(`Schema applied (${statements.length} statements).`);
} catch (error) {
  console.error("Migration failed:", error.message);
  process.exitCode = 1;
} finally {
  await sql.end({ timeout: 5 });
}
