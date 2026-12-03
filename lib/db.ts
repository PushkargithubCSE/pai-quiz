
import { Pool } from "pg";

// Ensure DATABASE_URL exists
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is missing");
}

// Reuse PostgreSQL connection pool
const globalForDB = globalThis as typeof globalThis & {
  pgPool?: Pool;
};

export const pool =
  globalForDB.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
    max: 1,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
  });

globalForDB.pgPool = pool;

// SQL tagged-template function
export async function sql(
  strings: TemplateStringsArray,
  ...values: unknown[]
) {
  let query = strings[0];

  for (let i = 0; i < values.length; i++) {
    query += `$${i + 1}${strings[i + 1]}`;
  }

  const result = await pool.query(query, values);

  return result.rows;
}

// Initialize database tables
export async function initDB() {
  try {
    // Participants table
    await sql`
      CREATE TABLE IF NOT EXISTS participants (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL UNIQUE,
        state TEXT NOT NULL DEFAULT '',
        district TEXT NOT NULL DEFAULT '',
        block TEXT DEFAULT '',
        gp TEXT DEFAULT '',
        score INTEGER NOT NULL,
        total_questions INTEGER NOT NULL,
        answers JSONB NOT NULL,
        completed_at TIMESTAMPTZ NOT NULL,
        time_taken INTEGER NOT NULL
      )
    `;

    // Ensure location columns exist
    await sql`
      ALTER TABLE participants
      ADD COLUMN IF NOT EXISTS state TEXT NOT NULL DEFAULT ''
    `;

    await sql`
      ALTER TABLE participants
      ADD COLUMN IF NOT EXISTS district TEXT NOT NULL DEFAULT ''
    `;

    await sql`
      ALTER TABLE participants
      ADD COLUMN IF NOT EXISTS block TEXT DEFAULT ''
    `;

    await sql`
      ALTER TABLE participants
      ADD COLUMN IF NOT EXISTS gp TEXT DEFAULT ''
    `;

    // Settings table
    await sql`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `;

    // Default quiz setting
    await sql`
      INSERT INTO settings (key, value)
      VALUES ('quiz_active', 'true')
      ON CONFLICT (key) DO NOTHING
    `;

    console.log("Supabase PostgreSQL initialized successfully!");

  } catch (error) {
    console.error("Database initialization error:", error);
    throw error;
  }
}
