import { useState } from "react";
import { API } from "./api";

export default function CheckStatus() {
    const [number, setNumber] = useState("");
    const [result, setResult] = useState(null);
    const [message, setMessage] = useState("");

    async function check(e) {
        e.preventDefault();
        setResult(null);
        setMessage("");
        const res = await fetch(`${API}/reports/${number}/status`);
        if (res.ok) setResult(await res.json());
        else setMessage("Report not found.");
    }
    return (
        <div>
            <h2>Check report status</h2>
            <form onSubmit={check} className="d-flex gap-2 mb-3">
                <input
                    className="form-control"
                    placeholder="Report number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    required
                />
                <button className="btn btn-primary" type="submit">Check</button>
            </form>
            {message && <div className="alert alert-warning">{message}</div>}
            {result && (
                <div className="alert alert-info">
                    Report <b>{result.id}</b> at {result.location}: <b>{result.status}</b>
                </div>
            )}
        </div>
    );
}