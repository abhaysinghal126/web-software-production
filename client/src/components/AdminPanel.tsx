import { type FormEvent, useState } from "react";
import {
	type AdminBooking,
	type AdminSession,
	fetchAllBookings,
	login,
} from "../api/admin";

// The office-manager area: log in, then see every booking in the system.
export function AdminPanel() {
	const [session, setSession] = useState<AdminSession | null>(null);
	const [bookings, setBookings] = useState<AdminBooking[]>([]);

	async function handleLogin(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const username = (form.elements.namedItem("username") as HTMLInputElement)
			.value;
		const password = (form.elements.namedItem("password") as HTMLInputElement)
			.value;
		try {
			const newSession = await login(username, password);
			setSession(newSession);
			setBookings(await fetchAllBookings(newSession.token));
		} catch (err) {
			alert((err as Error).message);
		}
	}

	if (!session) {
		return (
			<form onSubmit={handleLogin} className="loginform">
				<input name="username" placeholder="username" />
				<input name="password" type="password" placeholder="password" />
				<button type="submit">Log in</button>
			</form>
		);
	}

	return (
		<>
			<p className="muted">Signed in as {session.username}. All bookings:</p>
			<ul className="bookings">
				{bookings.map((b) => (
					<li key={b.id}>
						<span className="time">
							{new Date(b.startsAt).toLocaleString()}
						</span>
						<span className="res">{b.resourceName}</span>
						<span className="who">{b.memberName}</span>
					</li>
				))}
			</ul>
		</>
	);
}
