import { neon } from "@neondatabase/serverless";

// Postgres (Neon) access. Tables are created on first use, so a fresh database needs no setup step.

export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

let schemaReady: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  schemaReady ??= (async () => {
    const q = sql();
    await q`
      CREATE TABLE IF NOT EXISTS masari_users (
        id          TEXT PRIMARY KEY,
        email       TEXT NOT NULL UNIQUE,
        name        TEXT,
        image       TEXT,
        role        TEXT,
        level       TEXT,
        track       TEXT,
        mentor_exp  TEXT,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )`;
    await q`
      CREATE TABLE IF NOT EXISTS masari_user_data (
        user_id     TEXT NOT NULL REFERENCES masari_users(id) ON DELETE CASCADE,
        key         TEXT NOT NULL,
        value       JSONB NOT NULL,
        updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
        PRIMARY KEY (user_id, key)
      )`;
    // Anonymous feedback from the "ملاحظة / مشكل" button: no name, no email, no IP.
    await q`
      CREATE TABLE IF NOT EXISTS masari_feedback (
        id          BIGSERIAL PRIMARY KEY,
        kind        TEXT NOT NULL,
        message     TEXT NOT NULL,
        page        TEXT,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )`;
  })().catch((err) => {
    schemaReady = null; // retry on the next request
    throw err;
  });
  return schemaReady;
}

// The account is keyed by the Google email: the session id may differ from one sign-in to the next,
// so it is only used for a brand-new row. Returns the row's id, which all data hangs on.
export async function upsertAccount(user: { id: string; email: string; name: string | null; image: string | null }) {
  await ensureSchema();
  const [row] = await sql()`
    INSERT INTO masari_users (id, email, name, image)
    VALUES (${user.id}, ${user.email.toLowerCase()}, ${user.name}, ${user.image})
    ON CONFLICT (email) DO UPDATE SET image = EXCLUDED.image
    RETURNING id`;
  return row.id as string;
}

export async function findAccountId(email: string) {
  await ensureSchema();
  const [row] = await sql()`SELECT id FROM masari_users WHERE email = ${email.toLowerCase()}`;
  return (row?.id as string | undefined) ?? null;
}

export const DATA_KEYS =["riasec", "bac", "favorites", "checklist"] as const;
export type DataKey = (typeof DATA_KEYS)[number];

export type AccountProfile = {
  name: string | null;
  role: string | null;
  level: string | null;
  track: string | null;
  mentorExp: string | null;
};
