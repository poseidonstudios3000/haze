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

  if (missing.length > 0) {
    await pool.query(
      `ALTER TABLE inquiries ${missing.map((column) => `ADD COLUMN IF NOT EXISTS ${column} text`).join(", ")}`,
    );
    console.log(`[migrate] added to inquiries: ${missing.join(", ")}`);
  } else {
    console.log("[migrate] inquiries table is up to date");
  }

  await dropLegacyInquiryEmailTriggers(pool);
}

function quoteIdent(name: string) {
  return `"${name.replace(/"/g, '""')}"`;
}

/**
 * One inquiry was producing two notification emails: the app's full field
 * email, plus an older short template that is not in this codebase. That
 * second sender can only be a database trigger on inquiries (it fires on
 * insert and renders the row's created_at). Remove any trigger on inquiries
 * whose function sends email, so the app is the only notifier. Triggers that
 * do anything else are left alone.
 */
async function dropLegacyInquiryEmailTriggers(pool: Pool) {
  const { rows } = await pool.query(
    `SELECT t.tgname AS trigger_name, pg_get_functiondef(t.tgfoid) AS function_def
     FROM pg_trigger t
     WHERE t.tgrelid = 'inquiries'::regclass AND NOT t.tgisinternal`,
  );
  for (const row of rows) {
    const def = String(row.function_def ?? "").toLowerCase();
    const sendsEmail =
      def.includes("resend") ||
      def.includes("booking inquiry") ||
      def.includes("onboarding@") ||
      def.includes("net.http") ||
      def.includes("pg_net");
    if (!sendsEmail) continue;
    await pool.query(`DROP TRIGGER IF EXISTS ${quoteIdent(row.trigger_name)} ON inquiries`);
    console.log(`[migrate] dropped legacy inquiry email trigger: ${row.trigger_name}`);
  }
}
