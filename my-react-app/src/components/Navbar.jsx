import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import {
  FaGraduationCap,
  FaHome,
  FaInfoCircle,
  FaBook,
  FaUsers,
  FaCalendarAlt,
  FaEnvelope,
  FaLock
} from "react-icons/fa";

const Navbar = ({ onLoginClick }) => {
  return (
    <header className="header">
      <div className="logo">
        <FaGraduationCap className="logo-icon" />
        <span className="logo-text">CollegeFunda</span>
      </div>

      <div className="nav-center">
        <nav className="nav-links">
          <Link to="/" className="nav-item"><FaHome /> Home</Link>
          <Link to="/about" className="nav-item"><FaInfoCircle /> About</Link>
          <Link to="/courses" className="nav-item"><FaBook /> Courses</Link>
          <Link to="/admissions" className="nav-item"><FaUsers /> Admissions</Link>
          <Link to="/events" className="nav-item"><FaCalendarAlt /> Events</Link>
          <Link to="/contact" className="nav-item"><FaEnvelope /> Contact</Link>
        </nav>
      </div>

      <div className="nav-right">
        <button onClick={onLoginClick} className="login-btn">
          <FaLock /> Login
        </button>
      </div>
    </header>
  );
};

export default Navbar;
