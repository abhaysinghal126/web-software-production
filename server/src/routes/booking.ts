import { Router } from "express";
import { createBooking, getBookingsForDay } from "../store/booking.js";
import { findOrCreateMember } from "../store/member.js";
import type { NewBooking } from "../types/booking.js";

// Validates and narrows an unknown request body into a NewBooking,
// or returns null if any required field is missing/wrong type.
export function parseNewBooking(body: unknown): NewBooking | null {
	if (body === null || typeof body !== "object") {
		return null;
	}
	const { resourceId, name, email, startsAt, endsAt } =
		body as Partial<NewBooking>;

	if (
		typeof resourceId !== "number" ||
		typeof name !== "string" ||
		typeof email !== "string" ||
		typeof startsAt !== "string" ||
		typeof endsAt !== "string"
	) {
		return null;
	}

	return { resourceId, name, email, startsAt, endsAt };
}

// Mounted at /api/bookings in app.ts.
export const bookingRouter = Router();

// GET /api/bookings?date=YYYY-MM-DD — the day view.
bookingRouter.get("/", async (req, res) => {
	const { date } = req.query;
	if (typeof date !== "string") {
		res.status(400).json({ error: "date is required" });
		return;
	}
	res.json(await getBookingsForDay(date));
});

// POST /api/bookings — book a resource for a slot.
bookingRouter.post("/", async (req, res) => {
	const newBooking = parseNewBooking(req.body);
	if (!newBooking) {
		res.status(400).json({
			error: "resourceId, name, email, startsAt and endsAt are required",
		});
		return;
	}

	const member = await findOrCreateMember(newBooking.name, newBooking.email);
	const booking = await createBooking(member.id, newBooking);
	if (!booking) {
		res.status(409).json({ error: "That time slot is already booked" });
		return;
	}

	console.log(`Booking created: ${booking.id}`);
	res.status(201).json(booking);
});
