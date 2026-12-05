import { useEffect, useState } from "react";
import { API } from "./api";

export default function Admin() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [reports, setReports] = useState([]);
    const [error, setError] = useState("");

    function logout() {
        localStorage.removeItem("token");
        setToken(null);
        setReports([]);
    }

    async function login(e) {
        e.preventDefault();
        setError("");
        const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });
        if (res.ok) {
            const json = await res.json();
            localStorage.setItem("token", json.token);
            setToken(json.token);
        } else {
            setError("Wrong username or password");
        }
    }

    useEffect(() => {
        if (!token) return;
        fetch(`${API}/admin/reports`, { headers: { Authorization: `Token ${token}` } })
            .then((res) => {
                if (res.status === 401 || res.status === 403) {
                    logout();
                    return [];
                }
                return res.json();
            })
            .then((data) => setReports(Array.isArray(data) ? data : []));
    }, [token]);

    async function updateStatus(id, status) {
        const res = await fetch(`${API}/admin/reports/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify({ status }),
        });
        if (res.ok) {
            const updated = await res.json();
            setReports(reports.map((r) => (r.id === id ? updated : r)));
        }
    }

    if (!token) {
        return (
            <form onSubmit={login} className="d-grid gap-3">
                <h2>Admin login</h2>
                <input className="form-control" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                <input className="form-control" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button className="btn btn-primary" type="submit">Log in</button>
                {error && <div className="alert alert-danger">{error}</div>}
            </form>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="m-0">All reports</h2>
                <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Log out</button>
            </div>
            {reports.map((r) => (
                <div key={r.id} className="card mb-3">
                    <img src={r.photo} alt="" className="card-img-top" />
                    <div className="card-body">
                        <h5 className="card-title">Report #{r.id} - {r.location}</h5>
                        <p className="card-text">{r.description}</p>
                        <select
                            className="form-select"
                            value={r.status}
                            onChange={(e) => updateStatus(r.id, e.target.value)}
                        >
                            <option value="reported">Reported</option>
                            <option value="in_progress">In progress</option>
                            <option value="cleaned">Cleaned</option>
                        </select>
                    </div>
                </div>
            ))}
        </div>
    );
}