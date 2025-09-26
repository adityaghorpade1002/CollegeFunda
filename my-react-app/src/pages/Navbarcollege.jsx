import React from "react";
import "./Navbarcollege.css";
import { useAuth } from "../context/AuthContext"; 

const Navbar = ({ onLoginClick }) => {
  const { isAuthenticated, student, logout } = useAuth();  

  return (
    <nav className="navbar">
      {console.log("Navbar Authenticated:", isAuthenticated, "Student:", student)}
      <div className="navbar-logo">
        🎓 <span>CollegeFunda</span>
      </div>
      <ul className="navbar-links">
        <li><a href="#">🏠 Home</a></li>
        <li><a href="#">ℹ About</a></li>
        <li><a href="#">📚 Courses</a></li>
        <li><a href="#">👥 Admissions</a></li>
        <li><a href="#">📅 Events</a></li>
        <li><a href="#">✉ Contact</a></li>
      </ul>
      <div className="navbar-login">
        {isAuthenticated ? (
          <>
            <span className="welcome-msg">👋 Hi </span>
            <button onClick={logout}>🔑 Logout</button>
          </>
        ) : (
          <button onClick={onLoginClick}>🔐 Login</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;