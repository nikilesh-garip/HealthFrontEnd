import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

  const loadDoctors = async () => {
    setError("");
    try {
      const response = await client.get("/admin/doctors");
      setDoctors(response.data || []);
    } catch (err) {
      setError("Failed to load doctors.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Doctor Network</h1>
        <p>Approve credentials and specialties.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Approvals</h2>
          <p>Review onboarding requests and licenses.</p>
          <button onClick={loadDoctors}>Load doctors</button>
          {error && <p className="error">{error}</p>}
          {doctors.length > 0 ? (
            <div className="list">
              {doctors.map((doctor) => (
                <div key={doctor.id} className="list-item">
                  <strong>#{doctor.id}</strong> {doctor.user?.fullName} ({doctor.specialty})
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No doctors loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/admin">Back to admin console</Link>
      </p>
    </div>
  );
}
