import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function DoctorSchedule() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");

  const loadSchedule = async () => {
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const doctorId = auth.doctorId;
    if (!doctorId) {
      setError("No doctor profile found for this login.");
      return;
    }
    try {
      const response = await client.get(`/appointments/doctor/${doctorId}`);
      setAppointments(response.data || []);
    } catch (err) {
      setError("Failed to load schedule.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Doctor Schedule</h1>
        <p>Review upcoming appointments and availability.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Today's agenda</h2>
          <p>Load appointments for your doctor profile.</p>
          <button onClick={loadSchedule}>Refresh schedule</button>
          {error && <p className="error">{error}</p>}
          {appointments.length > 0 ? (
            <div className="list">
              {appointments.map((item) => (
                <div key={item.id} className="list-item">
                  <strong>#{item.id}</strong> {item.reason} ({item.status})
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No appointments loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/doctor">Back to doctor portal</Link>
      </p>
    </div>
  );
}
