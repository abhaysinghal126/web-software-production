import { AdminPanel } from "../components/AdminPanel";

// The office-manager page: log in and see every booking in the system.
export function AdminPage() {
	return (
		<section className="card">
			<h2>Office manager</h2>
			<AdminPanel />
		</section>
	);
}
