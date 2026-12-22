import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "../shared/schema.js";

neonConfig.webSocketConstructor = ws;

const databaseUrl = process.env.DATABASE_URL;

export const pool = databaseUrl
  ? new Pool({
      connectionString: databaseUrl,
      // Fail instead of waiting forever when the database doesn't answer.
      connectionTimeoutMillis: 8_000,
      query_timeout: 8_000,
    })
  : undefined;

// An idle connection can drop at any time. Without a listener that would crash
// the server; the pool opens a new connection for the next query by itself.
pool?.on("error", (err: Error) => console.error("[DB ERROR] Idle connection lost:", err.message));

export const db = databaseUrl
  ? drizzle({ client: pool!, schema })
  : new Proxy(
      {},
      {
        get() {
          throw new Error(
            "DATABASE_URL must be set before using database storage.",
          );
        },
      },
    ) as ReturnType<typeof drizzle>;
