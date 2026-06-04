import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './contact.css';

// ── Replace these with your EmailJS credentials ──────────────────
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
// ─────────────────────────────────────────────────────────────────

const Contact = () => {
  const formRef = useRef();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required.";
    if (!form.email.trim())   e.email   = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                              e.email   = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="contact-outer">
      <div className="contact-inner">
        <h2 className="experience-heading">Contact</h2>
        <p className="contact-sub">Have something in mind? Drop me a message.</p>

        <div className="contact-details">

          {/* Top row — Name & Email */}
          <div className="contact-detail-top">
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className={`contact-input ${errors.name ? "input-error" : ""}`}
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className={`contact-input ${errors.email ? "input-error" : ""}`}
              />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
          </div>

          {/* Message */}
          <div className="input-group full-width">
            <textarea
              name="message"
              placeholder="Your Message..."
              value={form.message}
              onChange={handleChange}
              className={`contact-textarea ${errors.message ? "input-error" : ""}`}
              rows={7}
            />
            {errors.message && <span className="error-msg">{errors.message}</span>}
          </div>

          {/* Submit */}
          <button
            className={`contact-btn ${status === "sending" ? "btn-sending" : ""}`}
            onClick={handleSubmit}
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {/* Feedback */}
          {status === "success" && (
            <p className="feedback success">✓ Message sent! I'll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="feedback error-fb">✗ Something went wrong. Please try again.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;