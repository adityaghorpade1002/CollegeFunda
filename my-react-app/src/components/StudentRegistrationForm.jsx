import React from "react";
import "./StudentRegistrationForm.css";
import { FaUser, FaEnvelope, FaPhone, FaBook, FaUniversity } from "react-icons/fa";

const StudentRegistrationForm = () => {
  return (
    <div className="form-container">
      <h2 className="form-title">Student Registration</h2>
      <form className="registration-form">
        <div className="form-group">
          <label><FaUser className="icon" /> Full Name</label>
          <input type="text" placeholder="Enter full name" required />
        </div>

        <div className="form-group">
          <label><FaEnvelope className="icon" /> Email</label>
          <input type="email" placeholder="Enter email" required />
        </div>

        <div className="form-group">
          <label><FaPhone className="icon" /> Mobile Number</label>
          <input type="tel" placeholder="Enter mobile number" required />
        </div>

        <div className="form-group">
          <label><FaBook className="icon" /> Course</label>
          <input type="text" placeholder="Enter course name" required />
        </div>

        <div className="form-group">
          <label><FaUniversity className="icon" /> College Name</label>
          <input type="text" placeholder="Enter college name" required />
        </div>

        <button type="submit" className="submit-btn">Register</button>
      </form>
    </div>
  );
};

export default StudentRegistrationForm;
