import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";

// Secret used to sign the office-manager login token.
const SESSION_SECRET = "loft-coworking-super-secret-123";

// Derives the login token for a username. The office manager presents this
// back as a Bearer token on admin requests.
export function makeToken(username: string): string {
	return crypto
		.createHmac("sha256", SESSION_SECRET)
		.update(username)
		.digest("hex");
}

// Express middleware: lets the request through only if it carries a valid
// admin token.
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
	const header = req.headers.authorization ?? "";
	const token = header.replace("Bearer ", "");
	if (token && token === makeToken("admin")) {
		next();
		return;
	}
	res.status(401).json({ error: "Not authorised" });
}
