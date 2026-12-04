import { type FormEvent, useState } from "react";
import type { NewBooking } from "../types/booking";
import type { Resource } from "../types/resource";

type BookingFormProps = {
	resources: Resource[];
	date: string;
	// Called with the new booking on submit; the parent decides what happens
	// next (this component doesn't know about the API).
	onBook: (booking: NewBooking) => Promise<void>;
};

// Form for booking a resource on the selected date. Keeps its own draft
// state and shows the result (booked, or why not).
export function BookingForm({ resources, date, onBook }: BookingFormProps) {
	const [resourceId, setResourceId] = useState("");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [start, setStart] = useState("09:00");
	const [end, setEnd] = useState("10:00");
	const [message, setMessage] = useState("");

	async function handleSubmit(event: FormEvent) {
		event.preventDefault();
		setMessage("");
		try {
			await onBook({
				resourceId: Number(resourceId),
				name,
				email,
				startsAt: `${date}T${start}:00`,
				endsAt: `${date}T${end}:00`,
			});
			setMessage("Booked!");
		} catch (err) {
			setMessage((err as Error).message);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="bookform">
			<select
				required
				value={resourceId}
				onChange={(e) => setResourceId(e.target.value)}
			>
				<option value="">Choose a desk or room…</option>
				{resources.map((r) => (
					<option key={r.id} value={r.id}>
						{r.name} ({r.kind}, seats {r.capacity})
					</option>
				))}
			</select>
			<input
				placeholder="Your name"
				required
				value={name}
				onChange={(e) => setName(e.target.value)}
			/>
			<input
				placeholder="Your email"
				type="email"
				required
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>
			<div className="times">
				<input
					type="time"
					value={start}
					onChange={(e) => setStart(e.target.value)}
				/>
				<span>to</span>
				<input
					type="time"
					value={end}
					onChange={(e) => setEnd(e.target.value)}
				/>
			</div>
			<button type="submit">Book {date}</button>
			{message && <p className="formmsg">{message}</p>}
		</form>
	);
}
