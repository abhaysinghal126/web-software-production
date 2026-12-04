import type { Resource } from "../types/resource";

// Thin wrapper around the backend REST API. Nothing else in the app should
// call `fetch` directly; this is the only place that knows the API's URL.
const API_URL = "http://localhost:3001/api/resources";

export async function fetchResources(): Promise<Resource[]> {
	const res = await fetch(API_URL);
	return res.json();
}
