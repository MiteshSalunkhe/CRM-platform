import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form);
      navigate("/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-intro">
        <div className="auth-brand">
          <span className="brand-mark">M</span>
          <strong>Mini CRM</strong>
        </div>
        <div>
          <p className="eyebrow">Simple customer management</p>
          <h1>Keep every customer conversation organized.</h1>
          <p>
            Manage customers, track leads, view progress, and send emails from
            one responsive workspace.
          </p>
        </div>
        <div className="intro-points">
          <span>Customer records</span>
          <span>Lead tracking</span>
          <span>Dashboard reports</span>
        </div>
      </section>

      <section className="auth-form-side">
        <form className="auth-card" onSubmit={handleSubmit}>
          <p className="eyebrow">Welcome back</p>
          <h2>Log in to your account</h2>
          <p className="muted-text">Enter your details to continue.</p>

          {error && <div className="alert alert-error">{error}</div>}

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </label>

          <button className="primary-button full-button" disabled={submitting}>
            {submitting ? "Logging in..." : "Log in"}
          </button>

          <p className="auth-switch">
            New to Mini CRM? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </section>
    </div>
  );
}

export default Login;
