import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    height: "",
    weight: "",
    role: "user",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (Number(form.age) < 18) {
      setError("Age must be at least 18.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      await registerUser({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
      });
      setSuccess("Account registered successfully! Redirecting to sign in...");
      setTimeout(() => navigate("/login"), 1100);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-stage">
      <div className="auth-showcase">
        <div className="hero-kicker">
          <span className="hero-kicker-dot" />
          <span>Personalized Metabolic Profile</span>
        </div>
        <h1 className="hero-title">
          Build Your <span className="serif-italic">Daily</span>
          <br />
          Nutrition Baseline
        </h1>
        <p className="hero-subtitle">
          Set up your profile with height, weight, and role. Admins can curate the food catalog, while members log meals and monitor daily intake.
        </p>
      </div>

      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="sub">Join Nutrify to start tracking meals and micronutrients.</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <div className="alert-banner error">{error}</div>}
          {success && <div className="alert-banner success">{success}</div>}

          <div className="form-grid-2">
            <div className="field-group">
              <label htmlFor="reg-name">Full Name</label>
              <input
                id="reg-name"
                name="name"
                required
                minLength={3}
                className="field-input"
                placeholder="Alex Rivera"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="field-group">
              <label htmlFor="reg-age">Age (18+)</label>
              <input
                id="reg-age"
                name="age"
                type="number"
                min={18}
                required
                className="field-input"
                placeholder="24"
                value={form.age}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="reg-email">Email Address</label>
            <input
              id="reg-email"
              name="email"
              type="email"
              required
              className="field-input"
              placeholder="alex@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="field-group">
            <label htmlFor="reg-password">Password (min 8 characters)</label>
            <input
              id="reg-password"
              name="password"
              type="password"
              minLength={8}
              required
              className="field-input"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label htmlFor="reg-height">Height (cm)</label>
              <input
                id="reg-height"
                name="height"
                type="number"
                min={50}
                required
                className="field-input"
                placeholder="175"
                value={form.height}
                onChange={handleChange}
              />
            </div>

            <div className="field-group">
              <label htmlFor="reg-weight">Weight (kg)</label>
              <input
                id="reg-weight"
                name="weight"
                type="number"
                min={20}
                required
                className="field-input"
                placeholder="70"
                value={form.weight}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="reg-role">Account Role</label>
            <select id="reg-role" name="role" className="field-input" value={form.role} onChange={handleChange}>
              <option value="user">User (Track & Log Meals)</option>
              <option value="admin">Admin (Manage Food Catalog)</option>
            </select>
          </div>

          <button type="submit" className="btn-gradient" disabled={loading} style={{ paddingBlock: 13 }}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: "0.88rem", color: "#5b5b66" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#7c3aed", fontWeight: 700 }}>
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
