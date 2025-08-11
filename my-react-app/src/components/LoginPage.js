import React, { useState } from "react";
import { FaTimes, FaEnvelope, FaLock } from "react-icons/fa";
import "./LoginPage.css";

const LoginPage = ({ onClose, onOpenRegister }) => {
  const [email, setEmail] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Here you can add actual login API call
    setShowPopup(true); // Show thank you popup after submit
  };

  return (
    <div className="login-modal">
      <div className="login-container">
        {/* Left Side */}
        <div className="login-left">
          <div className="logo-icon">🎓</div>
          <h1>CollegeFunda</h1>
          <p className="subtitle">Your Gateway to Higher Education</p>
          <h2>Welcome Back!</h2>
          <p className="description">
            Login to check your status, view applications, and more.
          </p>
        </div>

        {/* Right Side */}
        <div className="login-right">
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
          <h2>Student Login</h2>
          <p className="form-subtitle">Enter your credentials to continue</p>

          <form onSubmit={handleLoginSubmit}>
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                placeholder="Email Address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <FaLock className="input-icon" />
              <input type="password" placeholder="Password *" required />
            </div>

            <p className="register-text">
              Don’t have an account?{" "}
              <span
                className="register-link"
                onClick={() => {
                  onClose();
                  onOpenRegister();
                }}
              >
                Register Now
              </span>
            </p>

            <button type="submit" className="login-btn">
              LOGIN
            </button>
          </form>
        </div>
      </div>

      {/* Thank You Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>✅ Welcome!</h2>
            <p>Thank you <strong>{email}</strong> for logging in.</p>
            <button
              className="popup-close-btn"
              onClick={() => {
                setShowPopup(false);
                onClose(); // Close login modal after popup
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
