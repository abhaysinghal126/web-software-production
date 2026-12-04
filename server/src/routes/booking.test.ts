import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseNewBooking } from "./booking.js";

const valid = {
	resourceId: 1,
	name: "Alice",
	email: "alice@example.com",
	startsAt: "2026-12-07T09:00:00.000Z",
	endsAt: "2026-12-07T10:00:00.000Z",
};

describe("parseNewBooking", () => {
	it("accepts a complete booking body", () => {
		assert.deepEqual(parseNewBooking(valid), valid);
	});

	it("rejects a missing field", () => {
		const { email: _email, ...rest } = valid;
		assert.equal(parseNewBooking(rest), null);
	});

	it("rejects wrong field types", () => {
		assert.equal(parseNewBooking({ ...valid, resourceId: "1" }), null);
	});

	it("rejects non-object bodies", () => {
		assert.equal(parseNewBooking(null), null);
		assert.equal(parseNewBooking("nope"), null);
	});
});
