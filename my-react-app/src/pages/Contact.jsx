import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      {/* Header */}
      <header className="contact-header">
        <h1><b>Contact Us</b></h1>
        <p>
          Have questions or need more details? Get in touch with us and we’ll
          get back to you as soon as possible.
        </p>
      </header>

      <div className="contact-grid">
        {/* Contact Form */}
        <section className="contact-form">
          <h2>Send Us a Message</h2>
          <form>
            <div className="form-group">
              <input type="text" required />
              <label>Name</label>
            </div>
            <div className="form-group">
              <input type="email" required />
              <label>Email</label>
            </div>
            <div className="form-group">
              <input type="text" required />
              <label>Subject</label>
            </div>
            <div className="form-group">
              <textarea required></textarea>
              <label>Message</label>
            </div>
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </section>

        {/* Contact Info */}
        <section className="contact-info">
          <h2>Our Contact Details</h2>
          <div className="info-card">
            📍 <strong>Address:</strong> Pune, India
          </div>
          <div className="info-card">
            📞 <strong>Phone:</strong> +91 98765 43210
          </div>
          <div className="info-card">
            ✉️ <strong>Email:</strong> info@collegefunda.com
          </div>
          <iframe
            className="map"
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!..."
            loading="lazy"
          ></iframe>
        </section>
      </div>
    </div>
  );
}