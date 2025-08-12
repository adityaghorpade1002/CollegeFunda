// LoginPage.jsx
import React, { useState } from "react";
import "./LoginPage.css";
import { FaGraduationCap, FaEnvelope, FaLock, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ setShowRegister, setShowLogin }) => {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Login Successful!\nWelcome back, ${loginData.email}`);
    navigate("/"); 
  };

  // Close button handler — hide login and store flag
  const handleClose = () => {
    sessionStorage.setItem("loginClosed", "true"); // store flag in session
    if (setShowLogin) {
      setShowLogin(false); // close modal if opened as modal
    } else {
      navigate("/"); // fallback redirect
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="register-container">
        <button className="close-btn" onClick={handleClose}>
          <FaTimes />
        </button>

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

        <div className="register-right">
          <div className="register-header">
            <img
              src="https://cdn-icons-png.flaticon.com/512/929/929564.png"
              alt="icon"
            />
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
                onClick={() => navigate("/register")}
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
