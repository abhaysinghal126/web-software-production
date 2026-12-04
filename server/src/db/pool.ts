import { Pool } from "pg";

// Database connection. Configured via PG* environment variables; defaults
// match the local development setup from README.md.
export const pool = new Pool({
	host: process.env.PGHOST ?? "localhost",
	port: Number(process.env.PGPORT ?? 5432),
	user: process.env.PGUSER ?? "deskspace",
	password: process.env.PGPASSWORD ?? "deskspace_dev",
	database: process.env.PGDATABASE ?? "deskspace",
});
