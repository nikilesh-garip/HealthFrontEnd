import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function AppointmentBooking() {
  const [form, setForm] = useState({
    doctorId: "",
    startTime: "",
    endTime: "",
    reason: ""
  });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [appointments, setAppointments] = useState([]);

  const update = (key) => (event) => {
    setForm({ ...form, [key]: event.target.value });
  };

  const toIso = (value) => (value ? new Date(value).toISOString() : "");

  const submit = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const patientId = auth.patientId;
    if (!patientId || !form.doctorId || !form.startTime || !form.endTime) {
      setError("Fill doctor ID, start time, and end time.");
      return;
    }
    try {
      const payload = {
        patientId: Number(patientId),
        doctorId: Number(form.doctorId),
        startTime: toIso(form.startTime),
        endTime: toIso(form.endTime),
        reason: form.reason
      };
      const response = await client.post("/appointments", payload);
      setStatus(`Appointment created (ID ${response.data.id}).`);
    } catch (err) {
      setError("Failed to create appointment.");
    }
  };

  const loadAppointments = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const patientId = auth.patientId;
    if (!patientId) {
      setError("No patient profile found for this login.");
      return;
    }
    try {
      const response = await client.get(`/appointments/patient/${patientId}`);
      setAppointments(response.data || []);
    } catch (err) {
      setError("Failed to load appointments.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Book Appointment</h1>
        <p>Pick a doctor and request a time slot.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Request</h2>
          <p>Submit an appointment request for your account.</p>
          <div className="form-grid">
            <input
              placeholder="Doctor ID"
              value={form.doctorId}
              onChange={update("doctorId")}
            />
            <input
              type="datetime-local"
              value={form.startTime}
              onChange={update("startTime")}
            />
            <input
              type="datetime-local"
              value={form.endTime}
              onChange={update("endTime")}
            />
            <input
              placeholder="Reason"
              value={form.reason}
              onChange={update("reason")}
            />
          </div>
          <button onClick={submit}>Request appointment</button>
          {status && <p className="status">{status}</p>}
          {error && <p className="error">{error}</p>}
        </article>
        <article className="panel">
          <h2>Your appointments</h2>
          <p>Load appointments for your account.</p>
          <button onClick={loadAppointments}>Load appointments</button>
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
        <Link to="/patient">Back to patient portal</Link>
      </p>
    </div>
  );
}
