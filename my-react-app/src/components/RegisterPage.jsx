import React from "react";
import "./RegisterPage.css"; // Full styling is in this CSS file
import { FaFileAlt, FaGraduationCap, FaGlassCheers, FaClock, FaCertificate, FaCalendarAlt, FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaBookOpen } from "react-icons/fa";

const RegisterPage = () => {
  return (
    <div className="register-container">
      {/* Left Panel */}
      <div className="register-left">
        <h3>How Collegedunia helps you in Admission</h3>
        <div className="features-grid">
          <div className="feature-item"><FaFileAlt /><span>Brochure Details</span></div>
          <div className="feature-item"><FaGraduationCap /><span>Check Detailed Fees</span></div>
          <div className="feature-item"><FaGlassCheers /><span>Shortlist & Apply</span></div>
          <div className="feature-item"><FaClock /><span>24/7 Counselling</span></div>
          <div className="feature-item"><FaCertificate /><span>Scholarships</span></div>
          <div className="feature-item"><FaCalendarAlt /><span>Application Deadlines</span></div>
        </div>

        <div className="testimonial">
          <h4>What people say</h4>
          <div className="testimonial-box">
            <p>Collegedunia is a one-stop solution to all your education related queries.</p>
            <strong>Gurmeet Singh</strong>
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

        <form className="register-form">
          <div className="form-row">
            <div className="form-field">
              <FaUser /><input type="text" placeholder="Full Name *" required />
            </div>
            <div className="form-field">
              <FaEnvelope /><input type="email" placeholder="Email Address *" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <span className="country-code">+91</span>
              <FaPhoneAlt /><input type="tel" placeholder="Mobile Number *" required />
            </div>
            <div className="form-field">
              <FaMapMarkerAlt /><input type="text" placeholder="City You Live In *" required />
            </div>
          </div>

          <div className="form-field full-width">
            <FaBookOpen /><input type="text" placeholder="Course Interested In *" required />
          </div>

          <div className="form-agreement">
            <input type="checkbox" defaultChecked />
            <span>
              By submitting this form, you accept and agree to our <a href="#">Terms of Use</a>.
            </span>
          </div>

          <p className="login-link">Already Registered? <span>Click Here To Login.</span></p>

          <button type="submit" className="submit-btn">SUBMIT</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
