import React from "react";
import { useNavigate } from "react-router-dom";

export default function DoctorDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <header>
        <h1>Doctor Portal</h1>
        <p>Manage schedules, appointments, and patient care.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Today's appointments</h2>
          <p>Review upcoming visits and notes.</p>
          <button onClick={() => navigate("/doctor/schedule")}>View schedule</button>
        </article>
        <article className="panel">
          <h2>Prescriptions</h2>
          <p>Create and update prescriptions for patients.</p>
          <button onClick={() => navigate("/doctor/prescriptions")}>Create prescription</button>
        </article>
        <article className="panel">
          <h2>Patient records</h2>
          <p>Access health history and treatment plans.</p>
          <button onClick={() => navigate("/doctor/records")}>Open records</button>
        </article>
      </section>
    </div>
  );
}
