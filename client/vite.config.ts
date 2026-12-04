import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	server: {
		// The client calls the API at a relative /api path; forward it to the
		// local dev server so `npm run dev` keeps working without env vars.
		proxy: {
			"/api": "http://localhost:3001",
		},
	},
});
