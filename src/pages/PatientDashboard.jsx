import React from "react";
import { useNavigate } from "react-router-dom";

export default function PatientDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <header>
        <h1>Patient Portal</h1>
        <p>Track appointments, prescriptions, and AI guidance.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Book an appointment</h2>
          <p>Request visits with available doctors.</p>
          <button onClick={() => navigate("/patient/appointments")}>Schedule visit</button>
        </article>
        <article className="panel">
          <h2>Prescriptions</h2>
          <p>Upload images or view active medicine plans.</p>
          <button onClick={() => navigate("/patient/prescriptions")}>Upload prescription</button>
        </article>
        <article className="panel">
          <h2>Order medicines</h2>
          <p>Place orders from your prescriptions.</p>
          <button onClick={() => navigate("/patient/orders")}>Create order</button>
        </article>
        <article className="panel">
          <h2>Medicine reminders</h2>
          <p>SMS reminders for every dose.</p>
          <button onClick={() => navigate("/patient/reminders")}>Configure reminders</button>
        </article>
        <article className="panel">
          <h2>AI assistant</h2>
          <p>Chat about symptoms and care routines.</p>
          <button onClick={() => navigate("/patient/chat")}>Open chat</button>
        </article>
      </section>
    </div>
  );
}
