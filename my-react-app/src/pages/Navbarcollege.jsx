import React from "react";
import "./Navbarcollege.css";

const Navbar = () => {
  return (
    <nav className="navbar">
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
        <button>🔐 Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
