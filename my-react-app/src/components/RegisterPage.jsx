import React, { useState } from "react";
import "./RegisterPage.css";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaBook,
  FaMapMarkerAlt,
} from "react-icons/fa";

const RegisterPage = ({ onClose, onOpenLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    course: "",
    city: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Data:", formData);
    setShowPopup(true); // Show thank-you popup
  };

  // Handle popup close
  const handlePopupClose = () => {
    setShowPopup(false); // Hide popup
    setFormData({
      name: "",
      email: "",
      password: "",
      mobile: "",
      course: "",
      city: "",
    }); // Reset form
    onClose(); // Close registration modal
  };

  return (
    <>
      {/* Register Form Modal */}
      {!showPopup && (
        <div className="modal-overlay">
          <div className="register-container">
            {/* Left Section */}
            <div className="register-left">
              <div className="logo-section">
                <img
                  src="/logo192.png"
                  alt="CollegeFunda Logo"
                  className="logo-img"
                />
                <h1>CollegeFunda</h1>
                <p>Your Gateway to Higher Education</p>
              </div>
              <h2>Join Us Today!</h2>
              <p>Create your account to start your journey.</p>
            </div>

            {/* Right Section */}
            <div className="register-right">
              {/* Close Button */}
              <button className="close-btn" onClick={onClose}>
                &times;
              </button>

              <h2 className="form-title">
                <FaUser /> Create Account
              </h2>
              <p>Fill in your details to register</p>

              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    name="password"
                    placeholder="Password *"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number *"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <FaBook className="input-icon" />
                  <input
                    type="text"
                    name="course"
                    placeholder="Course Interested In *"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <FaMapMarkerAlt className="input-icon" />
                  <input
                    type="text"
                    name="city"
                    placeholder="Current City *"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="register-btn">
                  REGISTER
                </button>
              </form>

              <p className="login-link">
                Already have an account?{" "}
                <span
                  onClick={() => {
                    onClose();
                    onOpenLogin && onOpenLogin();
                  }}
                  className="link-text"
                >
                  Login
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Thank You Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>✅ Thank You!</h2>
            <p>
              Thank you <strong>{formData.email}</strong> for registering with
              CollegeFunda!
            </p>
            <button className="popup-close-btn" onClick={handlePopupClose}>
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default RegisterPage;
