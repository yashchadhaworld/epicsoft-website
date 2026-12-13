import "server-only";
import { collectionByKey } from "./cms-collections";
import { isDatabaseConfigured, query, toIso, toObject, toStr, type Row } from "./db";

export interface CmsItem {
  id: string;
  collection: string;
  slug: string | null;
  data: Record<string, string>;
  status: "draft" | "published";
  verified: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

const COLUMNS = "id, collection, slug, data, status, verified, sort_order, created_at, updated_at";

function mapItem(row: Row): CmsItem {
  return {
    id: toStr(row.id),
    collection: toStr(row.collection),
    slug: row.slug ? toStr(row.slug) : null,
    data: toObject<Record<string, string>>(row.data, {}),
    status: row.status === "published" ? "published" : "draft",
    verified: Boolean(row.verified),
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: toIso(row.created_at) ?? "",
    updatedAt: toIso(row.updated_at) ?? "",
  };
}

/** Items that may appear on the public site: published, and verified where the collection requires it. */
export async function listPublicItems(collection: string, limit = 50): Promise<CmsItem[]> {
  const def = collectionByKey(collection);
  if (!def || !isDatabaseConfigured()) return [];
  try {
    const rows = await query(
      `select ${COLUMNS} from cms_items
       where collection = $1::text and status = 'published' and ($2::boolean = false or verified = true)
       order by sort_order asc, created_at desc
       limit $3::int`,
      [collection, def.requiresVerification, limit],
    );
    return rows.map(mapItem);
  } catch (error) {
    console.error(`[cms] Could not load ${collection}:`, (error as Error).message);
    return [];
  }
}

export async function getPublicItemBySlug(collection: string, slug: string): Promise<CmsItem | null> {
  const def = collectionByKey(collection);
  if (!def || !isDatabaseConfigured()) return null;
  try {
    const rows = await query(
      `select ${COLUMNS} from cms_items
       where collection = $1::text and slug = $2::text and status = 'published' and ($3::boolean = false or verified = true)
       limit 1`,
      [collection, slug, def.requiresVerification],
    );
    return rows[0] ? mapItem(rows[0]) : null;
  } catch (error) {
    console.error(`[cms] Could not load ${collection}/${slug}:`, (error as Error).message);
    return null;
  }
}

/* ── Admin ──────────────────────────────────────────────────────────────── */

export async function listItems(collection: string): Promise<CmsItem[]> {
  const rows = await query(
    `select ${COLUMNS} from cms_items where collection = $1::text order by sort_order asc, created_at desc limit 500`,
    [collection],
  );
  return rows.map(mapItem);
}

export async function getItem(id: string): Promise<CmsItem | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const rows = await query(`select ${COLUMNS} from cms_items where id = $1::uuid`, [id]);
  return rows[0] ? mapItem(rows[0]) : null;
}

export async function createItem(input: {
  collection: string;
  slug: string | null;
  data: Record<string, string>;
  status: "draft" | "published";
  verified: boolean;
  sortOrder: number;
  userId: string;
}): Promise<string> {
  const rows = await query(
    `insert into cms_items (collection, slug, data, status, verified, sort_order, updated_by)
     values ($1::text, $2::text, $3::jsonb, $4::text, $5::boolean, $6::int, $7::uuid)
     returning id`,
    [input.collection, input.slug, JSON.stringify(input.data), input.status, input.verified, input.sortOrder, input.userId],
  );
  return toStr(rows[0]?.id);
}

export async function updateItem(
  id: string,
  input: { slug: string | null; data: Record<string, string>; status: "draft" | "published"; verified: boolean; sortOrder: number; userId: string },
) {
  await query(
    `update cms_items set slug = $2::text, data = $3::jsonb, status = $4::text, verified = $5::boolean,
       sort_order = $6::int, updated_at = now(), updated_by = $7::uuid
     where id = $1::uuid`,
    [id, input.slug, JSON.stringify(input.data), input.status, input.verified, input.sortOrder, input.userId],
  );
}

export async function deleteItem(id: string) {
  await query("delete from cms_items where id = $1::uuid", [id]);
}
