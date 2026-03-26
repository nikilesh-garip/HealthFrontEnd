import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import client from "../api/client.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await client.post("/auth/login", { email, password });
      const auth = response.data;
      localStorage.setItem("auth", JSON.stringify(auth));
      const role = auth.role;
      if (role === "PATIENT") {
        navigate("/patient");
      } else if (role === "DOCTOR") {
        navigate("/doctor");
      } else {
        navigate("/admin");
      }
    } catch (err) {
      const apiMessage = err?.response?.data?.message;
      setError(apiMessage || "Login failed. Check your credentials.");
    }
  };

  return (
    <div className="page">
      <section className="auth-card">
        <h1>HealthAgent</h1>
        <p className="subtitle">AI-powered care coordination</p>
        <form onSubmit={submit}>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          {error && <p className="error">{error}</p>}
          <button type="submit">Sign in</button>
        </form>
        <p className="footer-text">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </div>
  );
}
