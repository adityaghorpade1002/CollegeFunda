import React from "react";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Academics", href: "#academics" },
    { name: "Admissions", href: "#admissions" },
    { name: "Campus Life", href: "#campus" },
    { name: "Research", href: "#research" },
    { name: "Alumni", href: "#alumni" }
  ];

  const departments = [
    { name: "Computer Science", href: "#cs" },
    { name: "Engineering", href: "#engineering" },
    { name: "Business", href: "#business" },
    { name: "Arts & Sciences", href: "#arts" },
    { name: "Medicine", href: "#medicine" },
    { name: "Law", href: "#law" }
  ];

  const resources = [
    { name: "Library", href: "#library" },
    { name: "Student Portal", href: "#portal" },
    { name: "Career Services", href: "#careers" },
    { name: "IT Support", href: "#support" },
    { name: "Campus Map", href: "#map" },
    { name: "Events", href: "#events" }
  ];

  const contactInfo = {
    address: "123 University Avenue, Education City, EC 12345",
    phone: "+1 (555) 123-4567",
    email: "info@university.edu",
    fax: "+1 (555) 123-4568"
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", href: "#facebook" },
    { name: "Twitter", icon: "🐦", href: "#twitter" },
    { name: "Instagram", icon: "📷", href: "#instagram" },
    { name: "LinkedIn", icon: "💼", href: "#linkedin" },
    { name: "YouTube", icon: "📺", href: "#youtube" },
    { name: "WhatsApp", icon: "💬", href: "#whatsapp" }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    // Add your navigation logic here
    console.log(`Navigating to: ${href}`);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      alert(`Thank you for subscribing with email: ${email}`);
      e.target.reset();
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* University Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <h2>🎓 University</h2>
              <p className="footer-tagline">Excellence in Education Since 1950</p>
            </div>
            <p className="footer-description">
              Committed to providing world-class education and fostering innovation, 
              research, and personal growth in a diverse and inclusive environment.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  onClick={(e) => handleLinkClick(e, social.href)}
                  title={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div className="footer-section">
            <h3 className="footer-title">Departments</h3>
            <ul className="footer-links">
              {departments.map((dept, index) => (
                <li key={index}>
                  <a
                    href={dept.href}
                    onClick={(e) => handleLinkClick(e, dept.href)}
                  >
                    {dept.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-section">
            <h3 className="footer-title">Resources</h3>
            <ul className="footer-links">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.href}
                    onClick={(e) => handleLinkClick(e, resource.href)}
                  >
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="footer-section">
            <h3 className="footer-title">Contact Us</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <p>{contactInfo.address}</p>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <p>{contactInfo.phone}</p>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <p>{contactInfo.email}</p>
              </div>
            </div>

            <div className="newsletter">
              <h4>Stay Updated</h4>
              <p>Subscribe to our newsletter for latest updates</p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-copyright">
              <p>&copy; {currentYear} University. All rights reserved.</p>
            </div>
            <div className="footer-legal">
              <a href="#privacy" onClick={(e) => handleLinkClick(e, "#privacy")}>
                Privacy Policy
              </a>
              <a href="#terms" onClick={(e) => handleLinkClick(e, "#terms")}>
                Terms of Service
              </a>
              <a href="#accessibility" onClick={(e) => handleLinkClick(e, "#accessibility")}>
                Accessibility
              </a>
              <a href="#sitemap" onClick={(e) => handleLinkClick(e, "#sitemap")}>
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}