import { app } from "./app.js";

// Entry point: starts the HTTP server. Kept separate from app.ts so the app
// itself can be imported without opening a port.
const port = Number(process.env.PORT ?? 3001);

app.listen(port, () => {
	console.log(`Deskspace API listening on http://localhost:${port}`);
});
