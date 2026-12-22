import fs from "fs";
import path from "path";
import { pool } from "../server/db";

// Runs every migrations/*.sql file in name order. There is no journal table, so
// each file has to be safe to run again (ADD COLUMN IF NOT EXISTS and so on).
//
// `npm run db:migrate` runs it by hand; script/build.ts runs it on Vercel
// production builds, before the new code goes live.
if (!pool) {
  throw new Error("DATABASE_URL must be set to run migrations.");
}

const dir = path.resolve(import.meta.dirname, "..", "migrations");
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".sql")).sort();

try {
  for (const file of files) {
    await pool.query(fs.readFileSync(path.join(dir, file), "utf-8"));
    console.log(`[migrate] ${file} applied`);
  }
} finally {
  await pool.end();
}
