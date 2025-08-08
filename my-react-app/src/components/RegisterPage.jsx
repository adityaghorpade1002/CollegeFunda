import React, { useState } from "react";

import "./RegisterPage.css";
import {
  FaFileAlt, FaGraduationCap, FaClock, FaCertificate, FaCalendarAlt,
  FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaBookOpen, FaTimes
} from "react-icons/fa";

const RegisterPage = ({ onClose, setShowLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    city: '',
    gender: '',
    course: ''
  });

 const handleSubmit = (e) => {
  e.preventDefault();
  const container = document.querySelector('.register-container');
  container.classList.add('success-animation');

  setTimeout(() => {
    alert(`Registration successful! Welcome ${formData.fullName}!\n\nYour details have been submitted successfully.`);
    container.classList.remove('success-animation');
    onClose(); // 👈 close the registration modal after clicking OK
  }, 1000);
};


  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="registration-modal">
      <div className="register-container">
        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        {/* Left Panel */}
        <div className="register-left">
          <div className="left-content">
            <div className="brand-section">
              <div className="brand-logo">
                <FaGraduationCap className="logo-icon" />
                <h1>CollegeFunda</h1>
              </div>
              <p className="brand-tagline">Your Gateway to Higher Education</p>
            </div>

            <div className="benefits-section">
              <h3>Why Choose CollegeFunda?</h3>
              <div className="benefits-list">
                <div className="benefit-item">
                  <FaFileAlt className="benefit-icon" />
                  <div>
                    <h4>Easy Application Process</h4>
                    <p>Streamlined forms and quick submissions</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FaCertificate className="benefit-icon" />
                  <div>
                    <h4>Verified Colleges</h4>
                    <p>Only authentic and accredited institutions</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FaClock className="benefit-icon" />
                  <div>
                    <h4>24/7 Support</h4>
                    <p>Round-the-clock assistance for students</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <FaCalendarAlt className="benefit-icon" />
                  <div>
                    <h4>Latest Updates</h4>
                    <p>Stay informed about admission deadlines</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="register-right">
          <div className="register-header">
            <img src="https://cdn-icons-png.flaticon.com/512/929/929564.png" alt="icon" />
            <div>
              <h2>Register Now To Apply</h2>
              <p>Get details and latest updates</p>
            </div>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <FaUser />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name *"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-field">
                <FaEnvelope />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <span className="country-code">+91</span>
                <FaPhoneAlt />
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number *"
                  required
                  value={formData.mobile}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-field">
                <FaMapMarkerAlt />
                <input
                  type="text"
                  name="city"
                  placeholder="City You Live In *"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <label className="form-field full-width" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <span style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', fontWeight: '600', color: '#667eea' }}>
                  <FaUser style={{ marginRight: '8px' }} /> Gender *
                </span>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Male"
                      checked={formData.gender === "Male"}
                      onChange={handleInputChange}
                      required
                    /> Male
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Female"
                      checked={formData.gender === "Female"}
                      onChange={handleInputChange}
                    /> Female
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Other"
                      checked={formData.gender === "Other"}
                      onChange={handleInputChange}
                    /> Other
                  </label>
                </div>
              </label>
            </div>

            <div className="form-field full-width">
              <FaBookOpen />
              <input
                type="text"
                name="course"
                placeholder="Course Interested In *"
                required
                value={formData.course}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-agreement">
              <input type="checkbox" defaultChecked />
              <span>
                By submitting this form, you accept and agree to our <a href="#">Terms of Use</a>.
              </span>
            </div>

            <p className="login-link">
              Already Registered?{" "}
              <span
                onClick={() => {
                  onClose();           // Close Register modal
                  setShowLogin(true); // Open Login modal
                }}
                style={{ color: "#667eea", cursor: "pointer" }}
              >
                Click Here To Login.
              </span>
            </p>

            <button type="submit" className="submit-btn">SUBMIT</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
