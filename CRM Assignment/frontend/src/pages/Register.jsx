import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!/[a-z]/.test(form.password) || !/[A-Z]/.test(form.password)) {
      setError("Password must include uppercase and lowercase letters");
      return;
    }

    if (!/[0-9]/.test(form.password)) {
      setError("Password must include a number");
      return;
    }

    setSubmitting(true);

    try {
      await register(form);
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
          <p className="eyebrow">Start building relationships</p>
          <h1>A clear view of your customers and opportunities.</h1>
          <p>
            Create your workspace and start managing your customer pipeline in
            minutes.
          </p>
        </div>
        <div className="intro-points">
          <span>Easy to use</span>
          <span>Responsive design</span>
          <span>Secure login</span>
        </div>
      </section>

      <section className="auth-form-side">
        <form className="auth-card" onSubmit={handleSubmit}>
          <p className="eyebrow">Get started</p>
          <h2>Create your account</h2>
          <p className="muted-text">Set up your Mini CRM workspace.</p>

          {error && <div className="alert alert-error">{error}</div>}

          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              maxLength="80"
              required
            />
          </label>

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
              placeholder="At least 8 characters"
              minLength="8"
              maxLength="72"
              required
            />
          </label>
          <small className="field-help">
            Use uppercase, lowercase, and at least one number.
          </small>

          <button className="primary-button full-button" disabled={submitting}>
            {submitting ? "Creating account..." : "Create account"}
          </button>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </section>
    </div>
  );
}

export default Register;
