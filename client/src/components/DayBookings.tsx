import type { BookingWithDetails } from "../types/booking";
import { formatTime } from "../utils/datetime";

type DayBookingsProps = {
	bookings: BookingWithDetails[];
	loading: boolean;
	error: string;
};

// Presentational list of a day's bookings. No data fetching here — it just
// renders what it's given (see hooks/useDayBookings.ts).
export function DayBookings({ bookings, loading, error }: DayBookingsProps) {
	if (loading) {
		return <p>Loading…</p>;
	}
	if (error) {
		return <p className="err">{error}</p>;
	}
	if (bookings.length === 0) {
		return <p className="muted">Nothing booked this day.</p>;
	}

	return (
		<ul className="bookings">
			{bookings.map((b) => (
				<li key={b.id}>
					<span className="time">
						{formatTime(b.startsAt)}–{formatTime(b.endsAt)}
					</span>
					<span className="res">{b.resource?.name}</span>
					<span className="who">{b.member?.name}</span>
				</li>
			))}
		</ul>
	);
}
