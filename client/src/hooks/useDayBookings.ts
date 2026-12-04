import { useCallback, useEffect, useState } from "react";
import { fetchBookings } from "../api/bookings";
import type { BookingWithDetails } from "../types/booking";

// Owns the list of bookings for a given day and keeps it in sync with the
// API. Returns a `reload` so callers can refresh after making a booking.
export function useDayBookings(date: string) {
	const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const reload = useCallback(() => {
		setLoading(true);
		setError("");
		fetchBookings(date)
			.then(setBookings)
			.catch((e: Error) => setError(e.message))
			.finally(() => setLoading(false));
	}, [date]);

	useEffect(() => {
		reload();
	}, [reload]);

	return { bookings, loading, error, reload };
}
