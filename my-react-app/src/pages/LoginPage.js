// LoginPage.js
import React, { useState, useEffect } from "react";
import { FaPhone } from "react-icons/fa";
import "./LoginPage.css";
import { useAuth } from "../context/AuthContext.js";
import { loginWithPhone } from "../api/Student.js";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ onClose, onOpenRegister }) => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("phone");
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState("");
  const [student, setStudent] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  // ✅ Handle phone submission
  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    if (!/^\d{10}$/.test(phone)) {
      setErrors({ phone: "Enter a valid 10-digit phone number." });
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const response = await loginWithPhone(phone);

      if (response && (response.student || response.token)) {
        setToken(response.token);
        setStudent(response.student);
        setStep("otp");
        setApiError("");
      } else {
        setApiError("Phone number not registered.");
      }
    } catch (error) {
      setApiError(error.message || "Unable to verify phone. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Handle OTP submit
  const handleOtpSubmit = (e) => {
    e.preventDefault();
    setApiError("");

    if (!/^\d{6}$/.test(otp)) {
      setErrors({ otp: "Enter a valid 6-digit OTP." });
      return;
    }

    if (otp === "000000") {
      login(token, student);
      onClose();
    }
  };

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  return (
    <div className="login-modal">
      <div className="login-container-verify">
        {/* LEFT SIDE */}
        <div className="login-left">
          <div className="logo-section">
            <div className="logo-icon" style={{ marginBottom: "10px" }}>
              🎓
            </div>
            <div style={{ textAlign: "center" }}>
              <h1>CollegeFunda</h1>
              <p>Your Gateway to Higher Education</p>
            </div>
          </div>
          <h3>Welcome Back!</h3>
          <p className="description">
            Login to check your status, view applications, and more.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>

          {/* STEP 1: ENTER PHONE */}
          {step === "phone" && (
            <>
              <div className="login-header">
                <div className="login-icon">👤</div>
                <h2>Student Login</h2>
              </div>

              <p className="form-subtitle">
                Enter your phone number to continue
              </p>

              <form onSubmit={handlePhoneSubmit}>
                <div className="input-group">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength="10"
                    className={errors.phone ? "error" : ""}
                  />
                </div>
                {errors.phone && (
                  <p className="error-text">{errors.phone}</p>
                )}
                {apiError && (
                  <p className="error-text api-error">{apiError}</p>
                )}

                <button
                  type="submit"
                  className="login-btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Verifying..." : "Next"}
                </button>

                {/* ✅ Register + College Login Links */}
               <p className="register-text">
  Don’t have an account?{" "}
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      onOpenRegister();
    }}
    className="register-link"
  >
    Register Now
  </a>
  <br />
  Are you a college?{" "}
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      onClose(); // 👈 closes the login modal first
      setTimeout(() => navigate("/college/login"), 200); // 👈 navigates to CollegeLogin.jsx
    }}
    className="register-link"
  >
    Login Here
  </a>
</p>

              </form>
            </>
          )}

          {/* STEP 2: ENTER OTP */}
          {step === "otp" && (
            <div className="otp-step">
              <div className="login-header">
                <div className="login-icon">🔐</div>
                <h2>Verify OTP</h2>
              </div>

              <p className="form-subtitle">
                Enter the 6-digit OTP sent to <strong>{phone}</strong>
              </p>

              <div className="otp-container">
                {Array.from({ length: 6 }).map((_, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    className="otp-box"
                    value={otp[index] || ""}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      const newOtp = otp.split("");
                      newOtp[index] = value;
                      setOtp(newOtp.join(""));
                      if (value && index < 5) {
                        document
                          .getElementById(`otp-${index + 1}`)
                          .focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (
                        e.key === "Backspace" &&
                        !otp[index] &&
                        index > 0
                      ) {
                        document
                          .getElementById(`otp-${index - 1}`)
                          .focus();
                      }
                    }}
                  />
                ))}
              </div>

              {apiError && (
                <p className="error-text api-error">{apiError}</p>
              )}

              <button
                type="button"
                className="login-btn"
                onClick={handleOtpSubmit}
                disabled={otp.length !== 6}
                style={{ marginTop: "20px" }}
              >
                Verify OTP
              </button>

              <p
                className="change-number"
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                }}
              >
                Change phone number
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
