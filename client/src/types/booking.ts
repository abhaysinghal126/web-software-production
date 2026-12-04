// A booking as the day view returns it — decorated with its member and
// resource.
export type BookingWithDetails = {
	id: number;
	resourceId: number;
	memberId: number;
	startsAt: string;
	endsAt: string;
	status: string;
	member: { name: string; email: string } | null;
	resource: { name: string; kind: string } | null;
};

// Shape of the data sent when creating a booking.
export type NewBooking = {
	resourceId: number;
	name: string;
	email: string;
	startsAt: string;
	endsAt: string;
};
