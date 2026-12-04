import type { BookingWithDetails, NewBooking } from "../types/booking";

// Thin wrapper around the backend REST API. Nothing else in the app should
// call `fetch` directly; this is the only place that knows the API's URL.
const API_URL = "http://localhost:3001/api/bookings";

export async function fetchBookings(
	date: string,
): Promise<BookingWithDetails[]> {
	const res = await fetch(`${API_URL}?date=${date}`);
	if (!res.ok) {
		throw new Error("Could not load bookings");
	}
	return res.json();
}

export async function createBooking(booking: NewBooking) {
	const res = await fetch(API_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(booking),
	});
	const body = await res.json();
	if (!res.ok) {
		throw new Error(body.error ?? "Booking failed");
	}
	return body;
}
