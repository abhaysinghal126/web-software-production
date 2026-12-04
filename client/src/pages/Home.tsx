import { useState } from "react";
import { createBooking } from "../api/bookings";
import { BookingForm } from "../components/BookingForm";
import { DayBookings } from "../components/DayBookings";
import { useDayBookings } from "../hooks/useDayBookings";
import { useResources } from "../hooks/useResources";
import type { NewBooking } from "../types/booking";
import { today } from "../utils/datetime";

// The booking page: see a day's bookings and make a new one.
export function Home() {
	const [date, setDate] = useState(today());
	const resources = useResources();
	const { bookings, loading, error, reload } = useDayBookings(date);

	async function book(newBooking: NewBooking) {
		await createBooking(newBooking);
		reload();
	}

	return (
		<>
			<section className="card">
				<div className="row">
					<h2>Bookings for</h2>
					<input
						type="date"
						value={date}
						onChange={(e) => setDate(e.target.value)}
					/>
				</div>
				<DayBookings bookings={bookings} loading={loading} error={error} />
			</section>

			<section className="card">
				<h2>Make a booking</h2>
				<BookingForm resources={resources} date={date} onBook={book} />
			</section>
		</>
	);
}
