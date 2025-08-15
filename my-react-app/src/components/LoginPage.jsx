import React, { useState, useEffect } from "react";
import { FaTimes, FaEnvelope, FaLock } from "react-icons/fa";
import "./LoginPage.css";

const LoginPage = ({ onClose, onOpenRegister }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    console.log("Login Data:", formData);
    // TODO: Add login action
  };

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  return (
    <div className="login-modal">
      <div className="login-container">
        {/* Left panel */}
        <div className="login-left">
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
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close login form"
          >
            <FaTimes />
          </button>

          <div className="login-header">
            <div className="login-icon">👤</div>
            <h2>Student Login</h2>
          </div>
          <p className="form-subtitle" style={{ marginLeft: "90px" }}>Enter your credentials to continue</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "error" : ""}
                aria-describedby="emailError"
              />
              {errors.email && (
                <span id="emailError" className="error-text">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type="password"
                name="password"
                placeholder="Password *"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? "error" : ""}
                aria-describedby="passwordError"
              />
              {errors.password && (
                <span id="passwordError" className="error-text">
                  {errors.password}
                </span>
              )}
            </div>


            <button type="submit" className="login-btn">
              LOGIN
            </button>
              <br />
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
