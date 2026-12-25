import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

const globalForDb = globalThis as unknown as { __apexPool?: Pool }

const pool =
  globalForDb.__apexPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  })

if (process.env.NODE_ENV !== "production") {
  globalForDb.__apexPool = pool
}

export const db = drizzle(pool, { schema })
export { pool }
