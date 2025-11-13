import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      {/* Header */}
      <header className="contact-header">
        <h1>
          Contact <span>Us</span>
        </h1>
        <p>
          Have any questions or need assistance? We’re here to help you every
          step of the way.
        </p>
      </header>

      {/* Grid Section (Form + Info) */}
      <div className="contact-grid">
        {/* LEFT: Contact Form */}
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
              <textarea rows="4" required></textarea>
              <label>Message</label>
            </div>

            <button type="submit" className="send-btn">
              <FaPaperPlane className="send-icon" /> Send Message
            </button>
          </form>
        </section>

        {/* RIGHT: Contact Info */}
        <section className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Reach out through the details below or visit our office — we’re
            always happy to connect!
          </p>

          <div className="info-card">
            <FaMapMarkerAlt className="info-icon" />
            <div className="info-card-detail">
              <h4>Address</h4>
              <p>Pune, Maharashtra, India</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt className="info-icon" />
            <div className="info-card-detail">
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-card">
            <FaEnvelope className="info-icon" />
            <div className="info-card-detail">
              <h4>Email</h4>
              <p>info@collegefunda.com</p>
            </div>
          </div>

          <iframe
            className="map"
            title="collegefunda-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.134536689257!2d73.8567434148936!3d18.52043008740427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c07d2b6dd78f%3A0xfbbd8eb25d4f9a67!2sPune%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1695299086784!5m2!1sen!2sin"
            loading="lazy"
          ></iframe>
        </section>
      </div>
    </div>
  );
}
