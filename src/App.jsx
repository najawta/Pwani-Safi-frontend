import { Routes, Route, Link } from "react-router-dom";
import ReportForm from "./ReportForm";
import CheckStatus from "./CheckStatus";
import Admin from "./Admin";

export default function App() {
  return (
      <div className="container py-3" style={{ maxWidth: 640 }}>
        <h1 className="text-center text-primary">Pwani Safi</h1>
        <nav className="nav nav-pills justify-content-center mb-4">
          <Link className="nav-link" to="/">Report</Link>
          <Link className="nav-link" to="/status">Check status</Link>
          <Link className="nav-link" to="/admin">Admin</Link>
        </nav>
        <Routes>
          <Route path="/" element={<ReportForm />} />
          <Route path="/status" element={<CheckStatus />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
  );
}