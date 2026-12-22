import { pool } from "../server/db";
import { runMigrations } from "../server/migrate";

// `npm run db:migrate` runs this by hand; script/build.ts runs it on Vercel
// production builds, before the new code goes live.
if (!pool) {
  throw new Error("DATABASE_URL must be set to run migrations.");
}

try {
  await runMigrations(pool);
} finally {
  await pool.end();
}
