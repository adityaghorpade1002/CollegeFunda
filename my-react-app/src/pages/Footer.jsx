import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const toggleVisibility = () => {
    if (window.scrollY > 300) setIsVisible(true);
    else setIsVisible(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Find Colleges", href: "/colleges" },
    { name: "News & Articles", href: "/news" },
  ];

  const resources = [
    { name: "College Reviews", href: "/reviews" },
    { name: "FAQs", href: "/faq" },
    { name: "Contact Us", href: "/contact" }, // ✅ Link to Contact.js
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: "fab fa-facebook-f",
      href: "https://facebook.com",
      color: "social-facebook",
    },
    {
      name: "Twitter",
      icon: "fab fa-twitter",
      href: "https://twitter.com",
      color: "social-twitter",
    },
    {
      name: "Instagram",
      icon: "fab fa-instagram",
      href: "https://instagram.com",
      color: "social-instagram",
    },
    {
      name: "LinkedIn",
      icon: "fab fa-linkedin-in",
      href: "https://linkedin.com",
      color: "social-linkedin",
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-container">
          {/* Logo + About */}
          <div className="footer-section footer-about">
            <div className="footer-logo">
              <div className="logo-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>CollegeFunda</h3>
            </div>
            <p className="footer-description">
              Your one-stop destination for finding the best colleges and career
              paths. We help students make informed decisions.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <span>support@collegefunda.com</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.href} className="footer-link">
                    <i className="fas fa-angle-right"></i> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-section">
            <h4 className="footer-title">Resources</h4>
            <ul className="footer-links">
              {resources.map((resource, index) => (
                <li key={index}>
                  {/* ✅ Use Link to navigate to Contact.js */}
                  <Link to={resource.href} className="footer-link">
                    <i className="fas fa-angle-right"></i> {resource.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section footer-newsletter">
            <h4 className="footer-title">Stay Updated</h4>
            <p className="newsletter-description">
              Subscribe for the latest college news and updates.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-button">
                  {isSubscribed ? (
                    <i className="fas fa-check"></i>
                  ) : (
                    <i className="fas fa-paper-plane"></i>
                  )}
                </button>
              </div>
              {isSubscribed && (
                <div className="success-message">
                  <i className="fas fa-check-circle"></i> Subscribed!
                </div>
              )}
            </form>

            {/* Social Links */}
            <div className="social-media">
              <h5>Follow Us</h5>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-link ${social.color}`}
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="footer-bottom-content">
            <p>&copy; {new Date().getFullYear()} CollegeFunda. All Rights Reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="bottom-link">
                Privacy Policy
              </Link>
              <Link to="/terms" className="bottom-link">
                Terms of Use
              </Link>
              <Link to="/sitemap" className="bottom-link">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {isVisible && (
        <button onClick={scrollToTop} className="scroll-to-top">
          <i className="fas fa-arrow-up"></i>
        </button>
      )}
    </footer>
  );
};

export default Footer;
