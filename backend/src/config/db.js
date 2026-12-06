import "dotenv/config";
import pg from "pg";
import { readFile } from "node:fs/promises";

const { Pool } = pg;

const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT) || 5432,
  database: process.env.PGDATABASE || "mini_project",
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD,
  connectionTimeoutMillis: 5000,
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});

export async function initializeDatabase() {
  const schemaUrl = new URL("../../database/schema.sql", import.meta.url);
  const schema = await readFile(schemaUrl, "utf8");
  await pool.query(schema);
}

export default pool;