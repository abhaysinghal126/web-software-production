import { Router } from "express";
import { getResources } from "../store/resource.js";

// Mounted at /api/resources in app.ts.
export const resourceRouter = Router();

resourceRouter.get("/", async (_req, res) => {
	res.json(await getResources());
});
