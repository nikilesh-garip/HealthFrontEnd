import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function PatientOrders() {
  const [items, setItems] = useState([
    { medicineName: "", dosage: "", quantity: "" }
  ]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);

  const submit = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const patientId = auth.patientId;
    if (!patientId) {
      setError("No patient profile found for this login.");
      return;
    }
    try {
      const payload = {
        patientId: Number(patientId),
        items: items
          .filter((item) => item.medicineName)
          .map((item) => ({
            medicineName: item.medicineName,
            dosage: item.dosage,
            quantity: item.quantity ? Number(item.quantity) : null
          }))
      };
      const response = await client.post("/orders", payload);
      setStatus(`Order created (ID ${response.data.id}).`);
    } catch (err) {
      setError("Failed to create order.");
    }
  };

  const loadOrders = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const patientId = auth.patientId;
    if (!patientId) {
      setError("No patient profile found for this login.");
      return;
    }
    try {
      const response = await client.get(`/orders/patient/${patientId}`);
      setOrders(response.data || []);
    } catch (err) {
      setError("Failed to load orders.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Medicine Orders</h1>
        <p>Order medicines linked to prescriptions.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Create order</h2>
          <p>Provide medicine name, dosage, and quantity for delivery.</p>
          <div className="form-grid">
            {items.map((item, index) => (
              <div key={`order-item-${index}`} className="list-item">
                <input
                  placeholder="Medicine name"
                  value={item.medicineName}
                  onChange={(event) => {
                    const next = items.map((entry, idx) =>
                      idx === index ? { ...entry, medicineName: event.target.value } : entry
                    );
                    setItems(next);
                  }}
                />
                <input
                  placeholder="Dosage"
                  value={item.dosage}
                  onChange={(event) => {
                    const next = items.map((entry, idx) =>
                      idx === index ? { ...entry, dosage: event.target.value } : entry
                    );
                    setItems(next);
                  }}
                />
                <input
                  placeholder="Quantity"
                  value={item.quantity}
                  onChange={(event) => {
                    const next = items.map((entry, idx) =>
                      idx === index ? { ...entry, quantity: event.target.value } : entry
                    );
                    setItems(next);
                  }}
                />
                {items.length > 1 && (
                  <button
                    className="secondary"
                    onClick={() => setItems(items.filter((_, idx) => idx !== index))}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <button className="secondary" onClick={() => setItems([
            ...items,
            { medicineName: "", dosage: "", quantity: "" }
          ])}>Add medicine</button>
          <button onClick={submit}>Place order</button>
          {status && <p className="status">{status}</p>}
          {error && <p className="error">{error}</p>}
        </article>
        <article className="panel">
          <h2>Your orders</h2>
          <p>Load orders for your account.</p>
          <button onClick={loadOrders}>Load orders</button>
          {orders.length > 0 ? (
            <div className="list">
              {orders.map((item) => (
                <div key={item.id} className="list-item">
                  <strong>#{item.id}</strong> {item.status}
                  {item.deliveryAddress ? (
                    <div>Delivery: {item.deliveryAddress}</div>
                  ) : null}
                  {item.items && item.items.length > 0 ? (
                    <div>
                      {item.items.map((entry) => (
                        <div key={entry.id}>
                          {entry.medicineName} {entry.dosage} x{entry.quantity || 1}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="muted">No items listed.</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No orders loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/patient">Back to patient portal</Link>
      </p>
    </div>
  );
}
