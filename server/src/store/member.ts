import { pool } from "../db/pool.js";
import type { Member } from "../types/member.js";

// Looks up a member by email, creating one if they are booking for the first
// time. Bookings reference members by id.
export async function findOrCreateMember(
	name: string,
	email: string,
): Promise<Member> {
	const existing = await pool.query("SELECT * FROM members WHERE email = $1", [
		email,
	]);
	if (existing.rows[0]) {
		return existing.rows[0];
	}

	const created = await pool.query(
		"INSERT INTO members (name, email) VALUES ($1, $2) RETURNING *",
		[name, email],
	);
	return created.rows[0];
}
