import type { Pool } from "@neondatabase/serverless";

// Three answers added by the "Check Your Date" form. Nullable on purpose, so
// inquiries from the old form stay valid and readable.
const INQUIRY_COLUMNS = ["guest_count", "budget", "message"];

/**
 * Adds the columns above to the inquiries table if they are missing, and does
 * nothing otherwise. It never changes existing rows, so it is safe to run any
 * number of times, also from several server instances at once.
 *
 * Runs in the production build (script/build.ts), and again in the running
 * server before inquiries are first used (server/storage.ts).
 *
 * The SQL is in code, not in a .sql file, because Vercel's function bundle only
 * contains imported modules.
 */
export async function runMigrations(pool: Pool) {
  // Looking first avoids ALTER TABLE's table lock when there is nothing to add.
  const { rows } = await pool.query(
    "SELECT attname FROM pg_attribute WHERE attrelid = 'inquiries'::regclass AND NOT attisdropped",
  );
  const existing = new Set(rows.map((row) => row.attname));
  const missing = INQUIRY_COLUMNS.filter((column) => !existing.has(column));

  if (missing.length === 0) {
    console.log("[migrate] inquiries table is up to date");
    return;
  }

  await pool.query(
    `ALTER TABLE inquiries ${missing.map((column) => `ADD COLUMN IF NOT EXISTS ${column} text`).join(", ")}`,
  );
  console.log(`[migrate] added to inquiries: ${missing.join(", ")}`);
}
