// LoginPage.jsx
import React, { useState } from "react";
import "./RegisterPage.css"; // Reuse same styles
import { FaGraduationCap, FaEnvelope, FaLock, FaTimes } from "react-icons/fa";

const LoginPage = ({ onClose, setShowRegister }) => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Login Successful!\nWelcome back, ${loginData.email}`);
  };

  return (
    <div className="registration-modal">
      <div className="register-container">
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
              <h3>Welcome Back!</h3>
              <p style={{ textAlign: "center" }}>
                Login to check your status, view applications, and more.
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="register-right">
          <div className="register-header">
            <img src="https://cdn-icons-png.flaticon.com/512/929/929564.png" alt="icon" />
            <div>
              <h2>Student Login</h2>
              <p>Enter your credentials to continue</p>
            </div>
          </div>

          <form className="register-form" onSubmit={handleLoginSubmit}>
            <div className="form-field full-width">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                required
                value={loginData.email}
                onChange={handleLoginChange}
              />
            </div>

            <div className="form-field full-width">
              <FaLock />
              <input
                type="password"
                name="password"
                placeholder="Password *"
                required
                value={loginData.password}
                onChange={handleLoginChange}
              />
            </div>

            <p className="login-link">
              Don’t have an account?{" "}
              <span
  onClick={() => {
    onClose();             // Close the Login modal
    setShowRegister(true); // Open the Register modal
  }}
  style={{ color: "#667eea", cursor: "pointer" }}
>
  Register Now
</span>

            </p>

            <button type="submit" className="submit-btn">LOGIN</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
