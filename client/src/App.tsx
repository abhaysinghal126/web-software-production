import { Link, Route, Routes } from "react-router-dom";
import { AdminPage } from "./pages/AdminPage";
import { Home } from "./pages/Home";

// Composition root: the shared header/nav, then the routed pages.
function App() {
	return (
		<div className="wrap">
			<header>
				<h1>Deskspace</h1>
				<p className="sub">Loft Co-Work · desk &amp; room booking</p>
				<nav className="nav">
					<Link to="/">Bookings</Link>
					<Link to="/admin">Office manager</Link>
				</nav>
			</header>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/admin" element={<AdminPage />} />
			</Routes>
		</div>
	);
}

export default App;
