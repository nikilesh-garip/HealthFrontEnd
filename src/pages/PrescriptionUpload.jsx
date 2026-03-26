import React, { useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client.js";

export default function PrescriptionUpload() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    doctorId: "",
    instructions: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [medicines, setMedicines] = useState([
    { medicineName: "", dosage: "", frequency: "", duration: "", timeOfDay: "", mealTiming: "" }
  ]);
  const [prescriptions, setPrescriptions] = useState([]);

  const handleFile = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      setStatus(`Selected: ${file.name}`);
    }
  };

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
    const patientId = auth.patientId;
    if (!patientId || !form.doctorId) {
      setError("Fill doctor ID. Patient is taken from your login.");
      return;
    }
    try {
      const payload = {
        patientId: Number(patientId),
        doctorId: Number(form.doctorId),
        instructions: form.instructions,
        medicines: medicines.filter((item) => item.medicineName)
      };
      const response = await client.post("/prescriptions", payload);
      const prescriptionId = response.data.id;
      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);
        await client.post(`/prescriptions/${prescriptionId}/image`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      }
      setStatus(`Prescription created (ID ${prescriptionId}).`);
    } catch (err) {
      setError("Failed to create prescription.");
    }
  };

  const loadPrescriptions = async () => {
    setStatus("");
    setError("");
    const auth = JSON.parse(localStorage.getItem("auth") || "{}");
    const patientId = auth.patientId;
    if (!patientId) {
      setError("No patient profile found for this login.");
      return;
    }
    try {
      const response = await client.get(`/prescriptions/patient/${patientId}`);
      setPrescriptions(response.data || []);
    } catch (err) {
      setError("Failed to load prescriptions.");
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Prescription Upload</h1>
        <p>Store and track your prescriptions securely.</p>
      </header>
      <section className="grid">
        <article className="panel">
          <h2>Upload image</h2>
          <p>Attach prescription images (optional).</p>
          <input type="file" onChange={handleFile} />
          {status && <p className="status">{status}</p>}
          {error && <p className="error">{error}</p>}
        </article>
        <article className="panel">
          <h2>Create prescription</h2>
          <p>Submit structured medicine details and timing.</p>
          <div className="form-grid">
            <input
              placeholder="Doctor ID"
              value={form.doctorId}
              onChange={update("doctorId")}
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
        </article>
        <article className="panel">
          <h2>Your prescriptions</h2>
          <p>Load prescriptions for your account.</p>
          <button onClick={loadPrescriptions}>Load prescriptions</button>
          {prescriptions.length > 0 ? (
            <div className="list">
              {prescriptions.map((item) => (
                <div key={item.id} className="list-item">
                  <strong>#{item.id}</strong> {item.instructions}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No prescriptions loaded yet.</p>
          )}
        </article>
      </section>
      <p className="footer-text">
        <Link to="/patient">Back to patient portal</Link>
      </p>
    </div>
  );
}
