import { pool } from "../db/pool.js";
import type { Resource } from "../types/resource.js";

export async function getResources(): Promise<Resource[]> {
	const { rows } = await pool.query(
		"SELECT id, name, kind, capacity, location FROM resources ORDER BY name",
	);
	return rows;
}
