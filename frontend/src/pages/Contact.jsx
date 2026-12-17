
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";
import API from "../services/api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await API.post("/contact", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      setSuccess(
        response.data.message ||
        "Thank you! Your message has been received."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send your message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="page-banner">
        <span>WE ARE HERE TO HELP</span>
        <h1>Contact Us</h1>
        <p>
          Have a question or need assistance?
          We'd love to hear from you.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's start a conversation.</h2>
          <p>
            Reach out to us with your questions, suggestions,
            or feedback about HealLink.
          </p>

          <div className="contact-detail">
            <div><Mail size={22} /></div>
            <span>
              <strong>Email</strong>
              <small>support@heallink.example</small>
            </span>
          </div>

          <div className="contact-detail">
            <div><Phone size={22} /></div>
            <span>
              <strong>Phone</strong>
              <small>Contact through our website</small>
            </span>
          </div>

          <div className="contact-detail">
            <div><MapPin size={22} /></div>
            <span>
              <strong>Location</strong>
              <small>Pune, Maharashtra, India</small>
            </span>
          </div>

          <div className="contact-note">
            <MessageCircle size={23} />
            <p>
              Your feedback helps us improve the HealLink experience.
            </p>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="filter-field">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                maxLength="80"
                required
              />
            </div>

            <div className="filter-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                maxLength="254"
                required
              />
            </div>

            <div className="filter-field">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                maxLength="150"
                required
              />
            </div>

            <div className="filter-field">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                minLength="5"
                maxLength="2000"
                required
              />
            </div>

            {error && (
              <p className="error-message">{error}</p>
            )}

            {success && (
              <p className="success-message">{success}</p>
            )}

            <button
              type="submit"
              className="search-btn"
              disabled={submitting}
            >
              <Send size={17} />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
