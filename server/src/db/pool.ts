import { Pool } from "pg";

// Database connection. Works on my machine with a local postgres.
export const pool = new Pool({
	host: "localhost",
	port: 5432,
	user: "deskspace",
	password: "deskspace_dev",
	database: "deskspace",
});
