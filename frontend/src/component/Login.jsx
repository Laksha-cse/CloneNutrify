import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, setToken } from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser({ email: email.trim(), password });
      setToken(data.token, remember);
      navigate("/foods");
    } catch (err) {
      setError(err.message || "Unable to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-stage">
      <div className="auth-showcase">
        <div className="hero-kicker">
          <span className="hero-kicker-dot" />
          <span>Precision Nutrition Studio</span>
        </div>
        <h1 className="hero-title">
          Smart <span className="serif-italic">Nutrition</span>
          <br />
          for Next-Gen Health
        </h1>
        <p className="hero-subtitle">
          Track calories, balance macros, and inspect 14+ micronutrients per meal with a high-contrast editorial dashboard built for your Nutrify API.
        </p>

        <div className="telemetry-grid" style={{ marginTop: 28 }}>
          <div className="telemetry-stat">
            <div className="telemetry-stat-label">Macro Precision</div>
            <div className="telemetry-stat-value">14+ Metrics</div>
          </div>
          <div className="telemetry-stat">
            <div className="telemetry-stat-label">Daily Timeline</div>
            <div className="telemetry-stat-value">Real-Time</div>
          </div>
        </div>
      </div>

      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="sub">Sign in to access your food catalog and daily nutrition track.</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          {error && <div className="alert-banner error">{error}</div>}

          <div className="field-group">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              required
              className="field-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="login-password">Password</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                className="field-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="btn-soft-light"
                style={{ flex: "0 0 auto", paddingInline: 14 }}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "#5b5b66" }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Keep me signed in on this browser
          </label>

          <button type="submit" className="btn-gradient" disabled={loading} style={{ paddingBlock: 13 }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: "0.88rem", color: "#5b5b66" }}>
          New to Nutrify?{" "}
          <Link to="/register" style={{ color: "#7c3aed", fontWeight: 700 }}>
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
