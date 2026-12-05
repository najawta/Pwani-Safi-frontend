import { useState } from "react";
import { API } from "./api";

const LOCATIONS = [
    ["lamu_old_town", "Lamu Old Town"],
    ["shela", "Shela"],
    ["wiyoni", "Wiyoni"],
];
export default function ReportForm() {
    const [location, setLocation] = useState(LOCATIONS[0][0]);
    const [description, setDescription] = useState("");
    const [photo, setPhoto] = useState(null);
    const [number, setNumber] = useState(null);
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        setError("");
        setSending(true);
        const data = new FormData();
        data.append("location", location);
        data.append("description", description);
        data.append("photo", photo);
        try {
            const res = await fetch(`${API}/reports`, { method: "POST", body: data });
            if (res.ok) {
                const json = await res.json();
                setNumber(json.id);
                setDescription("");
                form.reset();
            } else {
                setError("Could not send the report. Check all fields.");
            }
        } catch {
            setError("Could not reach the server. Check your internet and try again.");
        } finally {
            setSending(false);
        }
    }
    return (
        <form onSubmit={handleSubmit} className="d-grid gap-3">
            <h2>Report a dirty spot</h2>
            <select className="form-select" value={location} onChange={(e) => setLocation(e.target.value)}>
                {LOCATIONS.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>
            <textarea
                className="form-control"
                placeholder="What did you see?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />
            <input
                className="form-control"
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files[0])}
                required
            />
            <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? "Sending..." : "Submit report"}
            </button>
            {error && <div className="alert alert-danger">{error}</div>}
            {number && (
                <div className="alert alert-success">
                    Thank you! Your report number is <b>{number}</b>. Keep it to check the status.
                </div>
            )}
        </form>
    );
}