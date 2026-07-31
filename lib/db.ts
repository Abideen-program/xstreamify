import { neon } from "@neondatabase/serverless";

// Works with any Postgres connection string, but is built for Neon's serverless
// driver — the storage Vercel provisions when you add "Neon Postgres" from the
// Storage tab (formerly "Vercel Postgres"). Vercel injects DATABASE_URL (or
// POSTGRES_URL, depending on how the integration was set up) automatically once
// the database is connected to this project.
const connectionString = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;

if (!connectionString) {
  throw new Error(
    "Missing DATABASE_URL (or POSTGRES_URL). Add a Postgres database to this project " +
      "in the Vercel dashboard's Storage tab, or set it locally in .env.local — see README.md."
  );
}

const sql = neon(connectionString);

let tableReady: Promise<unknown> | null = null;

function ensureTable() {
  if (!tableReady) {
    tableReady = sql`
      CREATE TABLE IF NOT EXISTS early_access_signups (
        email TEXT PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `;
  }
  return tableReady;
}

export async function addSignup(email: string): Promise<{ alreadyExists: boolean }> {
  await ensureTable();

  const existing = await sql`
    SELECT 1 FROM early_access_signups WHERE email = ${email};
  `;

  if (existing.length > 0) {
    return { alreadyExists: true };
  }

  await sql`
    INSERT INTO early_access_signups (email) VALUES (${email});
  `;
  return { alreadyExists: false };
}

export async function countSignups(): Promise<number> {
  await ensureTable();

  const rows = (await sql`
    SELECT COUNT(*)::int AS count FROM early_access_signups;
  `) as { count: number }[];

  return rows[0]?.count ?? 0;
}
