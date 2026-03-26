import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function DoctorPrescriptions() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    patientId: "",
    instructions: ""
  });
  const [medicines, setMedicines] = useState([
    { medicineName: "", dosage: "", frequency: "", duration: "", timeOfDay: "", mealTiming: "" }
  ]);
  const [prescriptions, setPrescriptions] = useState([]);

  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  const updateMedicine = (index, key) => (event) => {
    const next = medicines.map((item, idx) =>
      idx === index ? { ...item, [key]: event.target.value } : item
    );
    setMedicines(next);
  };
  const addMedicine = () => {
    setMedicines([
      ...medicines,
      { medicineName: "", dosage: "", frequency: "", duration: "", timeOfDay: "", mealTiming: "" }
    ]);
  };
  const removeMedicine = (index) => {
    setMedicines(medicines.filter((_, idx) => idx !== index));
  };

  const submit = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const doctorId = auth.doctorId;
    if (!form.patientId || !doctorId) {
      setError("Fill patient ID. Doctor is taken from your login.");
      return;
    }
    try {
      const payload = {
        patientId: Number(form.patientId),
        doctorId: Number(doctorId),
        instructions: form.instructions,
        medicines: medicines.filter((item) => item.medicineName)
      };
      const response = await client.post("/prescriptions", payload);
      setStatus(`Prescription created (ID ${response.data.id}).`);
    } catch (err) {
      setError("Failed to create prescription.");
    }
  };

  const loadByDoctor = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const doctorId = auth.doctorId;
    if (!doctorId) {
      setError("No doctor profile found for this login.");
      return;
    }
    try {
      const response = await client.get(`/prescriptions/doctor/${doctorId}`);
      setPrescriptions(response.data || []);
    } catch (err) {
      setError("Failed to load prescriptions.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Prescriptions</h1>
        <p>Create and manage patient prescriptions.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>New prescription</h2>
          <p>Capture medicine details, timing, and instructions.</p>
          <div className="form-grid">
            <input
              placeholder="Patient ID"
              value={form.patientId}
              onChange={update("patientId")}
            />
            <textarea
              rows="3"
              placeholder="Instructions"
              value={form.instructions}
              onChange={update("instructions")}
            />
          </div>
          <div className="list">
            {medicines.map((item, index) => (
              <div key={`medicine-${index}`} className="list-item">
                <input
                  placeholder="Medicine name"
                  value={item.medicineName}
                  onChange={updateMedicine(index, "medicineName")}
                />
                <input
                  placeholder="Dosage"
                  value={item.dosage}
                  onChange={updateMedicine(index, "dosage")}
                />
                <input
                  placeholder="Frequency"
                  value={item.frequency}
                  onChange={updateMedicine(index, "frequency")}
                />
                <input
                  placeholder="Duration"
                  value={item.duration}
                  onChange={updateMedicine(index, "duration")}
                />
                <input
                  placeholder="Reminder times (HH:mm, comma-separated)"
                  value={item.timeOfDay}
                  onChange={updateMedicine(index, "timeOfDay")}
                />
                <input
                  placeholder="Before/after meals"
                  value={item.mealTiming}
                  onChange={updateMedicine(index, "mealTiming")}
                />
                {medicines.length > 1 && (
                  <button className="secondary" onClick={() => removeMedicine(index)}>
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <button className="secondary" onClick={addMedicine}>Add medicine</button>
          <button onClick={submit}>Create prescription</button>
          {status && <p className="status">{status}</p>}
          {error && <p className="error">{error}</p>}
        </article>
        <article className="panel">
          <h2>Your prescriptions</h2>
          <p>Load prescriptions created by you.</p>
          <button onClick={loadByDoctor}>Load prescriptions</button>
          {prescriptions.length > 0 ? (
            <div className="list">
              {prescriptions.map((item) => (
                <div key={item.id} className="list-item">
                  <strong>#{item.id}</strong> {item.instructions}
                  {item.medicines && item.medicines.length > 0 ? (
                    <div>
                      {item.medicines.map((medicine) => (
                        <div key={medicine.id}>
                          {medicine.medicineName} {medicine.dosage} {medicine.frequency} {medicine.duration}
                          {medicine.timeOfDay ? ` | ${medicine.timeOfDay}` : ""}
                          {medicine.mealTiming ? ` | ${medicine.mealTiming}` : ""}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="muted">No medicines listed.</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No prescriptions loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/doctor">Back to doctor portal</Link>
      </p>
    </div>
  );
}
