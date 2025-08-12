import React, { useState, useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBook,
  FaTimes,
  FaClipboardList,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

import "./RegisterPage.css";

const RegisterPage = ({ onClose, onOpenLogin }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    gender: "",
    course: "",
    acceptedTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field as user types
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z]{2,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    } else if (!nameRegex.test(formData.firstName.trim())) {
      newErrors.firstName =
        "First name must be 2-30 letters without spaces or special chars.";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    } else if (!nameRegex.test(formData.lastName.trim())) {
      newErrors.lastName =
        "Last name must be 2-30 letters without spaces or special chars.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!mobileRegex.test(formData.mobile.trim())) {
      newErrors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select your gender.";
    }

    if (!formData.course.trim()) {
      newErrors.course = "Please enter your interested course.";
    } else if (formData.course.trim().length < 3) {
      newErrors.course = "Course name must be at least 3 characters.";
    }

    if (!formData.acceptedTerms) {
      newErrors.acceptedTerms = "You must accept the terms.";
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
    console.log("Register Data:", formData);
    setShowPopup(true);
  };

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  const handlePopupClose = () => {
    setShowPopup(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      gender: "",
      course: "",
      acceptedTerms: false,
    });
    setErrors({});
    onClose();
  };

  return (
    <>
      {!showPopup && (
        <div className="modal-overlay">
          <div className="register-container">
            {/* Left Side */}
            <div className="left-panel">
              <div className="logo-section">
                <div className="logo-icon">🎓</div>
                <h1>CollegeFunda</h1>
                <p>Your Gateway to Higher Education</p>
              </div>

              <h3>Why Choose CollegeFunda?</h3>
              <div className="info-box">
                <FaClipboardList className="info-icon" />
                <div>
                  <strong>Easy Application Process</strong>
                  <p>Streamlined forms and quick submissions</p>
                </div>
              </div>
              <div className="info-box">
                <FaCheckCircle className="info-icon" />
                <div>
                  <strong>Verified Colleges</strong>
                  <p>Only authentic and accredited institutions</p>
                </div>
              </div>
              <div className="info-box">
                <FaClock className="info-icon" />
                <div>
                  <strong>24/7 Support</strong>
                  <p>Round-the-clock assistance for students</p>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="right-panel">
              <button
                className="close-btn"
                onClick={onClose}
                aria-label="Close registration form"
              >
                <FaTimes size={20} />
              </button>
              <h2>Register Now To Apply</h2>
              <p className="subheading">Get details and latest updates</p>

              <form onSubmit={handleSubmit} className="register-form" noValidate>
                <div className="row">
                  <div className="input-group half-width">
                    <FaUser className="input-icon" />
                    <input
                      className={errors.firstName ? "error" : ""}
                      type="text"
                      name="firstName"
                      placeholder="First Name *"
                      value={formData.firstName}
                      onChange={handleChange}
                      aria-describedby="firstNameError"
                    />
                    {errors.firstName && (
                      <span id="firstNameError" className="error-text">
                        {errors.firstName}
                      </span>
                    )}
                  </div>

                  <div className="input-group half-width">
                    <FaUser className="input-icon" />
                    <input
                      className={errors.lastName ? "error" : ""}
                      type="text"
                      name="lastName"
                      placeholder="Last Name *"
                      value={formData.lastName}
                      onChange={handleChange}
                      aria-describedby="lastNameError"
                    />
                    {errors.lastName && (
                      <span id="lastNameError" className="error-text">
                        {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="input-group">
                  <FaEnvelope className="input-icon" />
                  <input
                    className={errors.email ? "error" : ""}
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    aria-describedby="emailError"
                  />
                  {errors.email && (
                    <span id="emailError" className="error-text">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="input-group">
                  <FaPhone className="input-icon" />
                  <input
                    className={errors.mobile ? "error" : ""}
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number *"
                    value={formData.mobile}
                    onChange={handleChange}
                    aria-describedby="mobileError"
                  />
                  {errors.mobile && (
                    <span id="mobileError" className="error-text">
                      {errors.mobile}
                    </span>
                  )}
                </div>

                <div
                  className={`gender-group ${errors.gender ? "error" : ""}`}
                  aria-describedby="genderError"
                >
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Male"
                      checked={formData.gender === "Male"}
                      onChange={handleChange}
                    />
                    Male
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Female"
                      checked={formData.gender === "Female"}
                      onChange={handleChange}
                    />
                    Female
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="Other"
                      checked={formData.gender === "Other"}
                      onChange={handleChange}
                    />
                    Other
                  </label>
                  {errors.gender && (
                    <span id="genderError" className="error-text">
                      {errors.gender}
                    </span>
                  )}
                </div>

                <div className="input-group">
                  <FaBook className="input-icon" />
                  <input
                    className={errors.course ? "error" : ""}
                    type="text"
                    name="course"
                    placeholder="Course Interested In *"
                    value={formData.course}
                    onChange={handleChange}
                    aria-describedby="courseError"
                  />
                  {errors.course && (
                    <span id="courseError" className="error-text">
                      {errors.course}
                    </span>
                  )}
                </div>

                <div className={`terms-checkbox ${errors.acceptedTerms ? "error" : ""}`}>
                  <input
                    type="checkbox"
                    name="acceptedTerms"
                    checked={formData.acceptedTerms}
                    onChange={handleChange}
                    id="terms"
                    aria-describedby="termsError"
                  />
                  <label htmlFor="terms">
                    By submitting this form, you accept and agree to our{" "}
                    <a href="/terms" target="_blank" rel="noopener noreferrer">
                      Terms of Use
                    </a>
                    .
                  </label>
                  {errors.acceptedTerms && (
                    <span id="termsError" className="error-text">
                      {errors.acceptedTerms}
                    </span>
                  )}
                </div>

                <button type="submit" className="register-btn">
                  Register
                </button>
              </form>

              {/* LOGIN LINK */}
              <p
                style={{
                  marginTop: "15px",
                  fontSize: "14px",
                  textAlign: "center",
                }}
              >
                Already have an account?{" "}
                <button
                  onClick={onOpenLogin}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#667eea",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontWeight: "600",
                    padding: 0,
                    fontSize: "14px",
                  }}
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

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
