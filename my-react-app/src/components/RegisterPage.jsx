import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./register.css";
import { register } from "../api/register";
import {
  FaFileAlt, FaGraduationCap, FaClock, FaCertificate, FaCalendarAlt,
  FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaBookOpen, FaTimes
} from "react-icons/fa";

// Import the LoginPage component
import LoginPage from "./LoginPage";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [apiResponse, setApiResponse] = useState(null);
  const [formData, setFormData] = useState({
    firstname: '',
    email: '',
    phone: '',
    city: '',
    gender: '',
    course_interested: ''
  });

  // Local state to toggle between Register and Login
  const [showLogin, setShowLogin] = useState(false);

   const handleSubmit = async (e) => {
  e.preventDefault();
  const resp = await register(formData);
  setApiResponse(resp); // Store success or error message
};



  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const [isOpen, setIsOpen] = useState(true);

// At top-level before return
if (!isOpen) return null;
  // Show login if toggled
  if (showLogin) return <LoginPage />;

  return (
    <div className="registration-modal">
      <div className="register-container">
      <button
  className="close-btn-register"
  onClick={() => navigate("/")}
 >x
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
                  name="firstname"
                  placeholder="First Name *"
                  required
                  value={formData.firstname}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-field">
                <FaUser />
                <input
                  type="text"
                  name="lastname"
                  placeholder="Last Name *"
                  required
                  value={formData.lasttname}
                  onChange={handleInputChange}
                />
              </div>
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

            <div className="form-row">
              <div className="form-field">
                <FaPhoneAlt />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number *"
                  required
                  value={formData.phone}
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
                  {["Male", "Female", "Other"].map((g) => (
                    <label key={g}>
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={formData.gender === g}
                        onChange={handleInputChange}
                        required
                      /> {g}
                    </label>
                  ))}
                </div>
              </label>
            </div>

            <div className="form-field full-width">
              <FaBookOpen />
              <input
                type="text"
                name="course_interested"
                placeholder="Course Interested In *"
                required
                value={formData.course_interested}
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
                style={{ color: "#667eea", cursor: "pointer" }}
                onClick={() => setShowLogin(true)}
              >
                Click Here To Login.
              </span>
            </p>

            <button type="submit" className="submit-btn">SUBMIT</button>
          </form>
       {apiResponse && (
  <div 
    style={{
      marginBottom: "15px",
      padding: "10px",
      borderRadius: "6px",
      backgroundColor: apiResponse.success ? "#d4edda" : "#f8d7da",
      color: apiResponse.success ? "#155724" : "#721c24",
      border: apiResponse.success ? "1px solid #c3e6cb" : "1px solid #f5c6cb"
    }}
  >
    {apiResponse.message}
  </div>
)}
        </div>



      </div>

    </div>
    
  );
};

export default RegisterPage;
