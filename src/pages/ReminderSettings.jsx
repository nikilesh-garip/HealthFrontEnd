import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function ReminderSettings() {
  const [enabled, setEnabled] = useState(true);
  const [timing, setTiming] = useState("30 minutes before");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [reminders, setReminders] = useState([]);

  const save = () => {
    setStatus(`Saved: ${enabled ? "On" : "Off"}, ${timing}`);
  };

  const loadReminders = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const patientId = auth.patientId;
    if (!patientId) {
      setError("No patient profile found for this login.");
      return;
    }
    try {
      const response = await client.get(`/reminders/patient/${patientId}`);
      setReminders(response.data || []);
    } catch (err) {
      setError("Failed to load reminders.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Reminder Settings</h1>
        <p>Manage SMS reminders for appointments and medicines.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>SMS alerts</h2>
          <p>Enable reminders and update timing.</p>
          <label>
            <input
              type="checkbox"
              checked={enabled}
              onChange={(event) => setEnabled(event.target.checked)}
            />
            Enable reminders
          </label>
          <select value={timing} onChange={(event) => setTiming(event.target.value)}>
            <option value="15 minutes before">15 minutes before</option>
            <option value="30 minutes before">30 minutes before</option>
            <option value="1 hour before">1 hour before</option>
            <option value="1 day before">1 day before</option>
          </select>
          <button onClick={save}>Save preferences</button>
          <button className="secondary" onClick={loadReminders}>Load reminders</button>
          {status && <p className="status">{status}</p>}
          {error && <p className="error">{error}</p>}
        </article>
        <article className="panel">
          <h2>Reminder preview</h2>
          <p>Upcoming reminders based on your data.</p>
          {reminders.length > 0 ? (
            <div className="list">
              {reminders.map((item) => (
                <div key={item.id} className="list-item">
                  {item.message}
                  {item.dueAt ? ` (${item.dueAt})` : ""}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No reminders loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/patient">Back to patient portal</Link>
      </p>
    </div>
  );
}
