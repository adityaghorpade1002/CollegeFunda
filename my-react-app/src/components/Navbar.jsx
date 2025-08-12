import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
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
  FaBars,
  FaTimes
} from "react-icons/fa";

const Navbar = ({ onLoginClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isHomePage =
      location.pathname.toLowerCase() === "/" ||
      location.pathname.toLowerCase() === "/home";

    const handleScroll = () => {
      if (isHomePage) {
        setIsScrolled(window.scrollY > 50);
      } else {
        setIsScrolled(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.left = "0";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.left = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.left = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { to: "/", icon: FaHome, text: "Home" },
    { to: "/about", icon: FaInfoCircle, text: "About" },
    { to: "/courses", icon: FaBook, text: "Courses" },
    { to: "/admissions", icon: FaUsers, text: "Admissions" },
    { to: "/events", icon: FaCalendarAlt, text: "Events" },
    { to: "/contact", icon: FaEnvelope, text: "Contact" }
  ];

  const handleLoginClick = () => {
    closeMobileMenu();
    if (onLoginClick) onLoginClick();
  };

  return (
    <>
      <header className={`header ${isScrolled ? "scrolled" : ""}`}>
        {/* Logo */}
        <Link
          to="/"
          className="logo"
          onClick={closeMobileMenu}
          aria-label="Go to Home"
        >
          <FaGraduationCap className="logo-icon" />
          <span className="logo-text">CollegeFunda</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-center">
          {navItems.map(({ to, icon: IconComponent, text }, index) => (
            <Link
              key={index}
              to={to}
              className="nav-item"
              onClick={closeMobileMenu}
            >
              <IconComponent />
              <span>{text}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Login Button - same style as nav item */}
        <div className="nav-right">
          <button
            onClick={handleLoginClick}
            className="nav-item"
            aria-label="Login"
          >
            <FaLock />
            <span>Login</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`mobile-menu-toggle ${
            isMobileMenuOpen ? "active" : ""
          }`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMobileMenu} />
      )}

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "active" : ""}`}>
        <nav className="mobile-menu-content">
          {navItems.map(({ to, icon: IconComponent, text }, index) => (
            <Link
              key={index}
              to={to}
              className="mobile-nav-item"
              onClick={closeMobileMenu}
            >
              <IconComponent className="mobile-nav-icon" />
              <span className="mobile-nav-text">{text}</span>
              <div className="mobile-nav-arrow">→</div>
            </Link>
          ))}

          {/* Mobile Login Button - same style as mobile nav item */}
          <button
            onClick={handleLoginClick}
            className="mobile-nav-item"
            aria-label="Login to Account"
          >
            <FaLock className="mobile-login-icon" />
            <span>Login to Account</span>
          </button>

          <div className="mobile-menu-footer">
            <div className="mobile-menu-brand">
              <FaGraduationCap className="mobile-brand-icon" />
              <span className="mobile-brand-text">CollegeFunda</span>
            </div>
            <p className="mobile-menu-tagline">
              Your Gateway to Higher Education
            </p>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
