export type Booking = {
	id: number;
	resourceId: number;
	memberId: number;
	// ISO timestamps, e.g. "2026-10-30T09:00:00.000Z".
	startsAt: string;
	endsAt: string;
	status: string;
};

// A booking decorated with its member and resource, as the day view returns it.
export type BookingWithDetails = Booking & {
	member: { name: string; email: string } | null;
	resource: { name: string; kind: string } | null;
};

// Shape of the data a client sends when creating a booking. The member is
// looked up (or created) from name + email; the id is assigned by the store.
export type NewBooking = {
	resourceId: number;
	name: string;
	email: string;
	startsAt: string;
	endsAt: string;
};
