import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    setError("");
    try {
      const response = await client.get("/admin/users");
      setUsers(response.data || []);
    } catch (err) {
      setError("Failed to load users.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>User Management</h1>
        <p>Manage patients, doctors, and admins.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Directory</h2>
          <p>Load user directory.</p>
          <button onClick={loadUsers}>Load users</button>
          {error && <p className="error">{error}</p>}
          {users.length > 0 ? (
            <div className="list">
              {users.map((user) => (
                <div key={user.id} className="list-item">
                  <strong>#{user.id}</strong> {user.fullName} ({user.role})
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No users loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/admin">Back to admin console</Link>
      </p>
    </div>
  );
}
