import React from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <header>
        <h1>Admin Console</h1>
        <p>Monitor activity and manage platform resources.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>User management</h2>
          <p>Manage patients, doctors, and admins.</p>
          <button onClick={() => navigate("/admin/users")}>Manage users</button>
        </article>
        <article className="panel">
          <h2>Doctor network</h2>
          <p>Approve credentials and specialties.</p>
          <button onClick={() => navigate("/admin/doctors")}>Review doctors</button>
        </article>
        <article className="panel">
          <h2>Medicine catalog</h2>
          <p>Maintain the master medicine list.</p>
          <button onClick={() => navigate("/admin/medicines")}>Manage medicines</button>
        </article>
      </section>
    </div>
  );
}
