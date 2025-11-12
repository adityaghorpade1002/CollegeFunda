// LoginPage.js

import React, { useState, useEffect } from "react";
import { FaPhone, FaKey } from "react-icons/fa";
import "./LoginPage.css";
import { useAuth } from '../context/AuthContext';
import { loginWithPhone } from "../api/Student.js"; // 👈 Import your new API function


const LoginPage = ({ onClose, onOpenRegister }) => {

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("phone");
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [token,setToken] = useState("");
  const [student,setStudent] = useState("")
  const { login } = useAuth();
const handlePhoneSubmit = async (e) => {
  e.preventDefault();
  setApiError("");

  // ✅ Validate phone
  if (!/^\d{10}$/.test(phone)) {
    setErrors({ phone: "Enter a valid 10-digit phone number." });
    return;
  }

  setErrors({});
  setIsLoading(true);

  try {
    // ✅ Call API to check if phone exists (do NOT login yet)
    const response = await loginWithPhone(phone);

    if (response && (response.student || response.token)) {
      // ✅ Phone exists → show OTP screen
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


  const validate = () => {
    const newErrors = {};
    const phoneRegex = /^\d{10}$/; // Simple regex for a 10-digit phone number

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    return newErrors;
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    setApiError("");

    if (!/^\d{6}$/.test(otp)) {
      setErrors({ otp: "Enter a valid 6-digit OTP." });
      return;
    }

<<<<<<< HEAD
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
=======
    // ✅ Fixed OTP logic
    if (otp === "000000") {
// ✅ Login only after OTP verified
      login(token,student);
  onClose();
}
  }
>>>>>>> 49ae234bc55a7f12059dace35941530aa708b022

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, []);

  return (
    <div className="login-modal">
<<<<<<< HEAD
      <div className="login-container">
          {/* Left panel (no changes) */}
=======
      <div className="login-container-verify">

>>>>>>> 49ae234bc55a7f12059dace35941530aa708b022
        <div className="login-left">
          <div className="logo-section">
            <div className="logo-icon" style={{ marginBottom: "10px" }}>🎓</div>
            <div style={{ textAlign: "center" }}>
              <h1>CollegeFunda</h1>
              <p>Your Gateway to Higher Education</p>
            </div>
          </div>
          <h3>Welcome Back !</h3>
          <p className="description">
            Login to check your status, view applications, and more.
          </p>
        </div>

        <div className="login-right">
          <button className="close-btn" onClick={onClose}>×</button>
<<<<<<< HEAD
          <div className="login-header">  
            <div className="login-icon">👤</div>
            <h2>Student Login</h2>
          </div>
          <p className="form-subtitle" style={{ marginLeft: "90px" }}>
            Enter your phone number to continue
          </p>
=======
>>>>>>> 49ae234bc55a7f12059dace35941530aa708b022

          {/* STEP 1: ENTER PHONE */}
          {step === "phone" && (
            <>
              <div className="login-header">
                <div className="login-icon">👤</div>
                <h2>Student Login</h2>
              </div>

              <p className="form-subtitle">Enter your phone number to continue</p>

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
                {errors.phone && <p className="error-text">{errors.phone}</p>}
                {apiError && <p className="error-text api-error">{apiError}</p>}
                <button type="submit" className="login-btn" disabled={isLoading}>
                  Next
                </button>

                <p className="register-text">
                  Don’t have an account?{" "}
                  <a href="#" onClick={(e) => { e.preventDefault(); onOpenRegister(); }} className="register-link">
                    Register Now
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

    <p className="form-subtitle">Enter the 6-digit OTP sent to <strong>{phone}</strong></p>

    <div className="otp-container">
      {Array.from({ length: 6 }).map((_, index) => (
        <input
        style={{padding:'0px'}}
          key={index}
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
              document.getElementById(`otp-${index + 1}`).focus();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !otp[index] && index > 0) {
              document.getElementById(`otp-${index - 1}`).focus();
            }
          }}
          id={`otp-${index}`}
        />
      ))}
    </div>

    {apiError && <p className="error-text api-error">{apiError}</p>}

    <button
      type="button"
      className="login-btn"
      onClick={handleOtpSubmit}
      disabled={otp.length !== 6}
      style={{ marginTop: "20px" }}
    >
      Verify OTP
    </button>

    <p className="change-number" onClick={() => { setStep("phone"); setOtp(""); }}>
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
