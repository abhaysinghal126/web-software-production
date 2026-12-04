import { useEffect, useState } from "react";
import { fetchResources } from "../api/resources";
import type { Resource } from "../types/resource";

// Loads the bookable resources once, on mount.
export function useResources() {
	const [resources, setResources] = useState<Resource[]>([]);

	useEffect(() => {
		fetchResources()
			.then(setResources)
			.catch(() => {});
	}, []);

	return resources;
}
