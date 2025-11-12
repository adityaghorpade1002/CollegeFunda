// LoginPage.js

import React, { useState, useEffect } from "react";
import { FaTimes, FaPhone } from "react-icons/fa"; // 👈 Import FaPhone
import "./LoginPage.css";
import { loginWithPhone } from "../api/Student.js"; // 👈 Import your new API function
import { useAuth } from '../context/AuthContext';

const LoginPage = ({ onClose, onOpenRegister }) => {
  // --- STATE MANAGEMENT ---
  
  const [phone, setPhone] = useState(""); // 👈 State for phone number
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(""); // 👈 State for server-side errors
  const [isLoading, setIsLoading] = useState(false); // 👈 State for loading indicator

  const { login } = useAuth();
  // --- HANDLERS ---
  const handleChange = (e) => {
    setPhone(e.target.value);
    setErrors({}); // Clear errors on change
    setApiError(""); // Clear API error on change
  };

  const validate = () => {
    const newErrors = {};
    const phoneRegex = /^\d{10}$/; // Simple regex for a 10-digit phone number

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    return newErrors;
  };
const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      // The API call remains the same
      const { token, student } = await loginWithPhone(phone); 

      // 👇 INSTEAD of localStorage, use the context function
      login(token, student);
      
      console.log("Login Successful!");
      onClose(); // Just close the modal, no need to reload

    } catch (error) {
      setApiError(error.message);
      console.error("Login failed:", error.message);
    } finally {
      setIsLoading(false);
    } 
  };

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);


  // --- JSX ---
  return (
    <div className="login-modal">
      <div className="login-container">
          {/* Left panel (no changes) */}
        <div className="login-left">
          {/* ... your existing left panel code */}
          <div className="logo-section">
            <div className="logo-icon" style={{ marginBottom: "10px" }}>🎓</div>
            <div style={{ textAlign: "center" }}>
              <h1 style={{ marginBottom: "10px" }}>CollegeFunda</h1>
              <p style={{ marginTop: 0 }}>Your Gateway to Higher Education</p>
            </div>

          </div>
          <h3>Welcome Back !</h3>
          <p className="description">
            Login to check your status, view applications, and more.
          </p>
        </div>

        {/* Right panel */}
        <div className="login-right">
          <button className="close-btn" onClick={onClose}>×</button>
          <div className="login-header">  
            <div className="login-icon">👤</div>
            <h2>Student Login</h2>
          </div>
          <p className="form-subtitle" style={{ marginLeft: "90px" }}>
            Enter your phone number to continue
          </p>

          <form onSubmit={handleSubmit} noValidate>
            {/* 👈 PHONE INPUT GROUP */}
            <div className="input-group">
              <FaPhone className="input-icon" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={phone}
                onChange={handleChange}
                className={errors.phone ? "error" : ""}
                maxLength="10"
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            {/* 👈 Display API Error Message */}
            {apiError && <p className="error-text api-error">{apiError}</p>}

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? "LOGGING IN..." : "LOGIN"}
            </button>

            <p className="register-text">
              Don’t have an account?{" "}
              <a href="#register" className="register-link" onClick={onOpenRegister}>
                Register Now
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;