import { Pool, types } from "pg";

types.setTypeParser(types.builtins.NUMERIC, (value) => Number(value))

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("error", (error) => {
  console.error("Postgres pool error:", error.message);
});