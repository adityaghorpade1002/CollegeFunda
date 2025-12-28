import React, { useState } from "react"; // --- ADDED useState ---

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import "./Contact.css";
import {contactData} from "../api/Contact";

// --- ADDED ---
// This is a mock API function. In a real app, this would be in its own file
// (e.g., 'src/api/contact.js') and would use 'axios' or 'fetch' to
// send the data to your backend.
const submitContactForm = async (data) => {
  
  const response = await contactData(data);

  // If successful, log the data and return
  console.log("Form data submitted:", data);
  return { success: true, message: "Message sent successfully!"};
};



export default function Contact() {
  // --- ADDED: State for form fields ---
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // --- ADDED: State for loading and form status (success/error) ---
  const [isLoading, setIsLoading] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // e.g., { type: 'success', msg: '...' }

  // --- ADDED: A single handler for all inputs ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // --- ADDED: Handler for the form submission ---
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the page from reloading
    setIsLoading(true);
    setFormStatus(null); // Clear any old messages

    try {
      // Call the (mock) API
      const result = await submitContactForm(formData);
      
      // On Success
      setFormStatus({ type: 'success', msg: result.message });
      setIsLoading(false);
      // Clear the form
      setFormData({ name: "", email: "", subject: "", message: "" }); 

    } catch (error) {
      // On Error
      setFormStatus({ type: 'error', msg: 'Something went wrong. Please try again.' });
      setIsLoading(false);
    }
  };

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
          
          {/* --- MODIFIED: Added onSubmit handler --- */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name" // --- ADDED ---
                value={formData.name} // --- ADDED ---
                onChange={handleChange} // --- ADDED ---
                required
              />
              <label>Name</label>
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email" // --- ADDED ---
                value={formData.email} // --- ADDED ---
                onChange={handleChange} // --- ADDED ---
                required
              />
              <label>Email</label>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject" // --- ADDED ---
                value={formData.subject} // --- ADDED ---
                onChange={handleChange} // --- ADDED ---
                required
              />
              <label>Subject</label>
            </div>

            <div className="form-group">
              <textarea
                name="message" // --- ADDED ---
                value={formData.message} // --- ADDED ---
                onChange={handleChange} // --- ADDED ---
                rows="4"
                required
              ></textarea>
              <label>Message</label>
            </div>

            {/* --- ADDED: Form Status Message --- */}
            {formStatus && (
              <div className={`form-status ${formStatus.type}`}>
                {formStatus.msg}
              </div>
            )}

            {/* --- MODIFIED: Added loading state --- */}
            <button type="submit" className="send-btn" disabled={isLoading}>
              <FaPaperPlane className="send-icon" />
              {isLoading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </section>

        {/* RIGHT: Contact Info (No changes) */}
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