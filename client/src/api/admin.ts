// Thin wrapper around the office-manager (admin) endpoints.
const API_URL = "http://localhost:3001/api/admin";

export type AdminSession = { token: string; username: string };

export type AdminBooking = {
	id: number;
	startsAt: string;
	endsAt: string;
	status: string;
	memberName: string;
	memberEmail: string;
	resourceName: string;
};

export async function login(
	username: string,
	password: string,
): Promise<AdminSession> {
	const res = await fetch(`${API_URL}/login`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ username, password }),
	});
	const body = await res.json();
	if (!res.ok) {
		throw new Error(body.error ?? "Login failed");
	}
	return body;
}

export async function fetchAllBookings(
	token: string,
): Promise<AdminBooking[]> {
	const res = await fetch(`${API_URL}/bookings`, {
		headers: { Authorization: `Bearer ${token}` },
	});
	if (!res.ok) {
		throw new Error("Could not load bookings");
	}
	return res.json();
}
