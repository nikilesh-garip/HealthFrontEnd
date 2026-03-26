import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function AdminMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState("");

  const loadMedicines = async () => {
    setError("");
    try {
      const response = await client.get("/admin/medicines");
      setMedicines(response.data || []);
    } catch (err) {
      setError("Failed to load medicines.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Medicine Catalog</h1>
        <p>Maintain the master medicine list.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Catalog</h2>
          <p>Load medicine inventory.</p>
          <button onClick={loadMedicines}>Load catalog</button>
          {error && <p className="error">{error}</p>}
          {medicines.length > 0 ? (
            <div className="list">
              {medicines.map((medicine) => (
                <div key={medicine.id} className="list-item">
                  <strong>#{medicine.id}</strong> {medicine.medicineName} ({medicine.dosage})
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No medicines loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/admin">Back to admin console</Link>
      </p>
    </div>
  );
}
