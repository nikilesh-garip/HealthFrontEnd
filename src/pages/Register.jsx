import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import client from "../api/client.js";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "PATIENT",
    phone: "",
    fullName: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await client.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      const apiMessage = err?.response?.data?.message;
      setError(apiMessage || "Registration failed. Try again.");
    }
  };

  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  return (
    <div className="page">
      <section className="auth-card">
        <h1>Create account</h1>
        <p className="subtitle">Join the unified care workspace</p>
        <form onSubmit={submit}>
          <label>Full name</label>
          <input value={form.fullName} onChange={update("fullName")} required />
          <label>Email</label>
          <input value={form.email} onChange={update("email")} type="email" required />
          <label>Password</label>
          <input value={form.password} onChange={update("password")} type="password" required />
          <label>Phone</label>
          <input value={form.phone} onChange={update("phone")} required />
          <label>Role</label>
          <select value={form.role} onChange={update("role")}>
            <option value="PATIENT">Patient</option>
            <option value="DOCTOR">Doctor</option>
            <option value="ADMIN">Admin</option>
          </select>
          {error && <p className="error">{error}</p>}
          <button type="submit">Create</button>
        </form>
        <p className="footer-text">
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </div>
  );
}
