import { useState } from "react";

import { apiRequest } from "../api/api";

const emptyForm = { to: "", subject: "", message: "" };

function Email() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const result = await apiRequest("/email/send", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setSuccess(result.message);
      setForm(emptyForm);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Communication</p>
          <h1>Send email</h1>
          <p>Send a direct message to a customer or lead.</p>
        </div>
      </div>

      <div className="email-layout">
        <form className="panel email-form" onSubmit={handleSubmit}>
          <div className="panel-heading">
            <div>
              <h2>New message</h2>
              <p>Complete the details below and send your email.</p>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <label>
            Recipient email
            <input
              type="email"
              name="to"
              value={form.to}
              onChange={handleChange}
              placeholder="customer@example.com"
              required
            />
          </label>

          <label>
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What is this email about?"
              maxLength="150"
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows="10"
              maxLength="10000"
              required
            />
          </label>

          <div className="email-footer">
            <span>{form.message.length} / 10,000 characters</span>
            <button className="primary-button" disabled={submitting}>
              {submitting ? "Sending..." : "Send email"}
            </button>
          </div>
        </form>

        <aside className="email-help">
          <div className="help-card">
            <span className="help-number">1</span>
            <div>
              <strong>Check the recipient</strong>
              <p>Make sure the customer or lead email address is correct.</p>
            </div>
          </div>
          <div className="help-card">
            <span className="help-number">2</span>
            <div>
              <strong>Use a clear subject</strong>
              <p>Keep it short so the recipient understands the purpose.</p>
            </div>
          </div>
          <div className="help-card">
            <span className="help-number">3</span>
            <div>
              <strong>Review before sending</strong>
              <p>Check your message for missing information and spelling.</p>
            </div>
          </div>
          <p className="email-note">
            Email delivery uses the SMTP settings configured in the backend
            <code>.env</code> file.
          </p>
        </aside>
      </div>
    </div>
  );
}

export default Email;
