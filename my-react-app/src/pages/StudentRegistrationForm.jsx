import React, { useState } from "react";
import "./StudentRegistrationForm.css";

export default function StudentRegistrationForm() {
  const [formData, setFormData] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Ensure boolean values & empty strings are handled
        body: JSON.stringify({
          ...formData,
          terms: !!formData.terms,
          newsletter: !!formData.newsletter,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSuccess(true);
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Reset form after success
        setTimeout(() => {
          setSuccess(false);
          setFormData({});
        }, 3000);
      } else {
        alert("Registration failed: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🎓 Student Registration</h1>
        <p>Join our academic community - Complete your registration below</p>
      </div>

      <div className="form-container">
        {success && (
          <div className="success-message">
            ✅ Registration submitted successfully! We'll contact you soon with further details.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <FormGroup label="First Name" name="firstName" required value={formData.firstName || ""} onChange={handleChange} />
            <FormGroup label="Last Name" name="lastName" required value={formData.lastName || ""} onChange={handleChange} />
            <FormGroup label="Email Address" name="email" type="email" required value={formData.email || ""} onChange={handleChange} />
            <FormGroup label="Phone Number" name="phone" type="tel" required value={formData.phone || ""} onChange={handleChange} />
            <FormGroup label="Date of Birth" name="dateOfBirth" type="date" required value={formData.dateOfBirth || ""} onChange={handleChange} />
            <FormGroup label="Gender" name="gender" type="select" required value={formData.gender || ""} onChange={handleChange} options={["Male", "Female", "Other", "Prefer not to say"]} />
            <FormGroup label="Program of Interest" name="program" type="select" required value={formData.program || ""} onChange={handleChange} options={["Computer Science", "Business Administration", "Engineering", "Medicine", "Liberal Arts", "Psychology", "Education", "Other"]} />
            <FormGroup label="Student ID (if applicable)" name="studentId" value={formData.studentId || ""} onChange={handleChange} />
            <FormGroup label="Address" name="address" type="textarea" required value={formData.address || ""} onChange={handleChange} fullWidth />
            <FormGroup label="City" name="city" required value={formData.city || ""} onChange={handleChange} />
            <FormGroup label="ZIP Code" name="zipCode" required value={formData.zipCode || ""} onChange={handleChange} />
            <FormGroup label="Emergency Contact Name" name="emergencyContact" required value={formData.emergencyContact || ""} onChange={handleChange} />
            <FormGroup label="Emergency Contact Phone" name="emergencyPhone" type="tel" required value={formData.emergencyPhone || ""} onChange={handleChange} />
          </div>

          <div className="checkbox-group">
            <input type="checkbox" id="terms" name="terms" required onChange={handleChange} checked={formData.terms || false} />
            <label htmlFor="terms">
              I agree to the Terms and Conditions and Privacy Policy <span className="required">*</span>
            </label>
          </div>

          <div className="checkbox-group">
            <input type="checkbox" id="newsletter" name="newsletter" onChange={handleChange} checked={formData.newsletter || false} />
            <label htmlFor="newsletter">I would like to receive updates and newsletters from the college</label>
          </div>

          <button type="submit" className="submit-btn">
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
}

function FormGroup({ label, name, type = "text", required, value, onChange, options = [], fullWidth }) {
  return (
    <div className={`form-group ${fullWidth ? "full-width" : ""}`}>
      <label htmlFor={name}>
        {label} {required && <span className="required">*</span>}
      </label>
      {type === "select" ? (
        <select id={name} name={name} required={required} value={value} onChange={onChange}>
          <option value="">Select {label}</option>
          {options.map((opt, idx) => (
            <option value={opt} key={idx}>
              {opt}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea id={name} name={name} required={required} value={value} onChange={onChange} />
      ) : (
        <input type={type} id={name} name={name} required={required} value={value} onChange={onChange} />
      )}
    </div>
  );
}
