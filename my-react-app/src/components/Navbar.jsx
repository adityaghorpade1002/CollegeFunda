import React, { useState, useEffect } from "react";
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
  FaBars,
  FaTimes
} from "react-icons/fa";

const Navbar = ({ onLoginClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle window resize and zoom to manage mobile view
  useEffect(() => {
    const handleResize = () => {
      // Get the actual viewport width (accounts for zoom)
      const viewportWidth = window.innerWidth;
      
      // Close mobile menu if viewport becomes wide enough
      if (viewportWidth > 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    // Initial check
    handleResize();
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [isMobileMenuOpen]);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle clicks outside menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('.header') && !event.target.closest('.mobile-menu')) {
        closeMobileMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.left = '0';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.left = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.left = '';
    };
  }, [isMobileMenuOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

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
    if (onLoginClick) {
      onLoginClick();
    }
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        {/* Logo Section */}
        <div className="logo" onClick={closeMobileMenu}>
          <FaGraduationCap className="logo-icon" />
          <span className="logo-text">CollegeFunda</span>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-center">
          <nav className="nav-links">
            {navItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Link 
                  key={index}
                  to={item.to} 
                  className="nav-item"
                >
                  <IconComponent /> 
                  <span>{item.text}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Desktop Login Button */}
        <div className="nav-right">
          <button onClick={handleLoginClick} className="login-btn">
            <FaLock /> 
            <span>Login</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay" 
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Dropdown Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-content">
          {/* Mobile Navigation Links */}
          <nav className="mobile-nav-links">
            {navItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Link 
                  key={index}
                  to={item.to} 
                  className="mobile-nav-item"
                  onClick={closeMobileMenu}
                >
                  <IconComponent className="mobile-nav-icon" />
                  <span className="mobile-nav-text">{item.text}</span>
                  <div className="mobile-nav-arrow">→</div>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Login Button */}
          <div className="mobile-login-section">
            <button 
              onClick={handleLoginClick} 
              className="mobile-login-btn"
            >
              <FaLock className="mobile-login-icon" />
              <span>Login to Account</span>
            </button>
          </div>

          {/* Mobile Menu Footer */}
          <div className="mobile-menu-footer">
            <div className="mobile-menu-brand">
              <FaGraduationCap className="mobile-brand-icon" />
              <span className="mobile-brand-text">CollegeFunda</span>
            </div>
            <p className="mobile-menu-tagline">Your Gateway to Higher Education</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;