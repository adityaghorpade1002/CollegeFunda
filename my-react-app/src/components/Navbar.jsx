import React, { useState } from "react";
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
  FaLock,
} from "react-icons/fa";
import RegisterPage from "./RegisterPage";
import LoginPage from "./LoginPage"; // Import your login component

const Navbar = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleRegisterClick = () => {
    setShowRegister(true);
  };

  const handleCloseRegister = () => {
    setShowRegister(false);
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
  };

  return (
    <>
      <header className="header">
        <div className="logo">
          <FaGraduationCap className="logo-icon" />
          <span className="logo-text">CollegeFunda</span>
        </div>

        <nav className="nav-links">
          <Link to="/" className="nav-item"><FaHome /> Home</Link>
          <Link to="/about" className="nav-item"><FaInfoCircle /> About</Link>
          <Link to="/courses" className="nav-item"><FaBook /> Courses</Link>
          <Link to="/admissions" className="nav-item"><FaUsers /> Admissions</Link>
          <Link to="/events" className="nav-item"><FaCalendarAlt /> Events</Link>
          <Link to="/contact" className="nav-item"><FaEnvelope /> Contact</Link>
        </nav>

        <div className="nav-right">
          <button className="login-btn" onClick={handleRegisterClick}>
            <FaLock /> Login
          </button>
        </div>
      </header>

      {/* Register Modal */}
      {showRegister && (
        <div className="modal-overlay">
          <div className="modal-content">
            <RegisterPage
              onClose={handleCloseRegister}
              setShowLogin={(val) => {
                setShowRegister(false); // Close Register
                if (val) setShowLogin(true); // Open Login if needed
              }}
            />
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="modal-content">
            <LoginPage onClose={handleCloseLogin} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
