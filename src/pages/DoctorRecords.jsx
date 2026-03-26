import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function DoctorRecords() {
  const [patients, setPatients] = useState([]);
  const [history, setHistory] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadPatients = async () => {
    setError("");
    setHistory(null);
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const doctorId = auth.doctorId;
    if (!doctorId) {
      setError("No doctor profile found for this login.");
      return;
    }
    setLoading(true);
    try {
      const response = await client.get(`/doctors/${doctorId}/patients`);
      setPatients(response.data || []);
    } catch (err) {
      setError("Failed to load patients.");
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async (patientId) => {
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const doctorId = auth.doctorId;
    if (!doctorId) {
      setError("No doctor profile found for this login.");
      return;
    }
    setLoading(true);
    try {
      const response = await client.get(`/doctors/${doctorId}/patients/${patientId}/history`);
      setHistory(response.data || null);
    } catch (err) {
      setError("Failed to load patient history.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Patient Records</h1>
        <p>Review patient history and care plans.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Patients</h2>
          <p>Load patients you have treated.</p>
          <button onClick={loadPatients} disabled={loading}>Load patients</button>
          {error && <p className="error">{error}</p>}
          {patients.length > 0 ? (
            <div className="list">
              {patients.map((patient) => (
                <button
                  key={patient.id}
                  className="list-item"
                  onClick={() => loadHistory(patient.id)}
                >
                  <strong>#{patient.id}</strong> {patient.fullName}
                </button>
              ))}
            </div>
          ) : (
            <p className="muted">No patients loaded yet.</p>
          )}
        </article>
        <article className="panel">
          <h2>Selected patient</h2>
          <p>Appointments and prescriptions for this patient.</p>
          {history ? (
            <div className="list">
              <div className="list-item">
                <strong>{history.patient.fullName}</strong>
                <div>{history.patient.email}</div>
                <div>{history.patient.phone}</div>
                <div>{history.patient.address}</div>
              </div>
              <div className="list-item">
                <strong>Appointments</strong>
                {history.appointments.length > 0 ? (
                  history.appointments.map((item) => (
                    <div key={item.id}>
                      #{item.id} {item.reason} ({item.status})
                    </div>
                  ))
                ) : (
                  <div className="muted">No appointments for this patient.</div>
                )}
              </div>
              <div className="list-item">
                <strong>Prescriptions</strong>
                {history.prescriptions.length > 0 ? (
                  history.prescriptions.map((item) => (
                    <div key={item.id}>
                      #{item.id} {item.instructions}
                    </div>
                  ))
                ) : (
                  <div className="muted">No prescriptions for this patient.</div>
                )}
              </div>
            </div>
          ) : (
            <p className="muted">Select a patient to view history.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/doctor">Back to doctor portal</Link>
      </p>
    </div>
  );
}
