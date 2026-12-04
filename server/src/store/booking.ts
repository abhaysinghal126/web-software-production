import { pool } from "../db/pool.js";
import type {
	Booking,
	BookingWithDetails,
	NewBooking,
} from "../types/booking.js";

// Returns a day's confirmed bookings, each decorated with its member and
// resource so the day view can show who booked what.
export async function getBookingsForDay(
	date: string,
): Promise<BookingWithDetails[]> {
	const { rows: bookings } = await pool.query(
		`SELECT id,
		        resource_id AS "resourceId",
		        member_id   AS "memberId",
		        starts_at   AS "startsAt",
		        ends_at     AS "endsAt",
		        status
		   FROM bookings
		  WHERE starts_at::date = $1 AND status = 'confirmed'
		  ORDER BY starts_at`,
		[date],
	);

	// decorate each booking with who booked it and which resource
	for (const b of bookings as BookingWithDetails[]) {
		const member = await pool.query(
			"SELECT name, email FROM members WHERE id = $1",
			[b.memberId],
		);
		b.member = member.rows[0] ?? null;

		const resource = await pool.query(
			"SELECT name, kind FROM resources WHERE id = $1",
			[b.resourceId],
		);
		b.resource = resource.rows[0] ?? null;
	}

	return bookings as BookingWithDetails[];
}

// Creates a confirmed booking if the resource is free for the requested slot.
// Returns the new booking, or null if the slot is already taken.
export async function createBooking(
	memberId: number,
	booking: NewBooking,
): Promise<Booking | null> {
	// make sure the resource is free for the requested slot
	const conflict = await pool.query(
		`SELECT 1 FROM bookings
		  WHERE resource_id = $1
		    AND status = 'confirmed'
		    AND starts_at >= $2
		    AND starts_at < $3`,
		[booking.resourceId, booking.startsAt, booking.endsAt],
	);
	if ((conflict.rowCount ?? 0) > 0) {
		return null;
	}

	const { rows } = await pool.query(
		`INSERT INTO bookings (resource_id, member_id, starts_at, ends_at, status)
		      VALUES ($1, $2, $3, $4, 'confirmed')
		   RETURNING id,
		             resource_id AS "resourceId",
		             member_id   AS "memberId",
		             starts_at   AS "startsAt",
		             ends_at     AS "endsAt",
		             status`,
		[booking.resourceId, memberId, booking.startsAt, booking.endsAt],
	);
	return rows[0];
}

// Every booking in the system, newest first — for the office-manager view.
export async function getAllBookings() {
	const { rows } = await pool.query(
		`SELECT b.id,
		        b.starts_at AS "startsAt",
		        b.ends_at   AS "endsAt",
		        b.status,
		        m.name  AS "memberName",
		        m.email AS "memberEmail",
		        r.name  AS "resourceName"
		   FROM bookings b
		   JOIN members m   ON m.id = b.member_id
		   JOIN resources r ON r.id = b.resource_id
		  ORDER BY b.starts_at DESC`,
	);
	return rows;
}
