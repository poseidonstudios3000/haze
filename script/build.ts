import { execSync } from "child_process";
import path from "path";

const rootDir = path.resolve(import.meta.dirname, "..");

// Only for the live site: preview and local builds must never touch its database.
// A failed migration stops the deploy, so the new code can't go live without the
// columns it writes to. Without DATABASE_URL there is no database to migrate.
if (process.env.VERCEL_ENV === "production" && process.env.DATABASE_URL) {
  console.log("Running database migrations...");
  execSync("tsx script/migrate.ts", { cwd: rootDir, stdio: "inherit" });
}

console.log("Building frontend with Vite...");
execSync("npm run build:client", {
  cwd: rootDir,
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});

console.log("Generating route-specific SEO HTML...");
execSync("tsx script/generate-seo-pages.ts", {
  cwd: rootDir,
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});

// Body prerendering runs after the per-route head is in place. It is optional
// and non-fatal: SKIP_PRERENDER=true skips it, and it self-skips when no
// Chromium is available, so it can never break the build.
if (process.env.SKIP_PRERENDER === "true") {
  console.log("Skipping body prerendering (SKIP_PRERENDER=true)...");
} else {
  console.log("Prerendering route bodies with headless Chrome...");
  execSync("tsx script/prerender.ts", {
    cwd: rootDir,
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: "production" },
  });
}

console.log("Building server with esbuild...");
execSync("npm run build:server", {
  cwd: rootDir,
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});

console.log("Build complete!");
