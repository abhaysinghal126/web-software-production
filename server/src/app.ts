import cors from "cors";
import express from "express";
import { adminRouter } from "./routes/admin.js";
import { bookingRouter } from "./routes/booking.js";
import { resourceRouter } from "./routes/resource.js";

// Builds the Express app but does not start listening, so it can be imported
// without side effects.
export const app = express();

// Allow the Vite dev server (a different origin) to call this API.
app.use(cors());

// Parse JSON request bodies into req.body.
app.use(express.json());

app.use((req, _res, next) => {
	console.log(`${req.method} ${req.url}`);
	next();
});

app.use("/api/resources", resourceRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/admin", adminRouter);
