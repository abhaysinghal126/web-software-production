import { Router } from "express";
import { makeToken, requireAdmin } from "../auth.js";
import { pool } from "../db/pool.js";
import { getAllBookings } from "../store/booking.js";

// Mounted at /api/admin in app.ts (so routes here are relative:
// "/login" is POST /api/admin/login, "/bookings" is GET /api/admin/bookings).
export const adminRouter = Router();

// The office manager logs in to see every booking.
adminRouter.post("/login", async (req, res) => {
	const { username, password } = req.body as {
		username?: string;
		password?: string;
	};

	const { rows } = await pool.query(
		"SELECT * FROM admin_users WHERE username = $1",
		[username],
	);
	const user = rows[0];
	if (!user || user.password !== password) {
		res.status(401).json({ error: "Invalid credentials" });
		return;
	}

	res.json({ token: makeToken(user.username), username: user.username });
});

adminRouter.get("/bookings", requireAdmin, async (_req, res) => {
	res.json(await getAllBookings());
});
