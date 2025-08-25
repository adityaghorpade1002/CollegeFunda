 import React, { useState } from 'react';
 import './Footer.css';
//  I'll create a comprehensive footer component for your university website with separate CSS styling!
 const Footer = () => {
 const [email, setEmail] = useState('');
 const [isSubscribed, setIsSubscribed] = useState(false);
 const handleNewsletterSubmit = (e) => {
 e.preventDefault();
 if (email) {
 setIsSubscribed(true);
 setEmail('');
 setTimeout(() => setIsSubscribed(false), 3000);
 }
 };
 const quickLinks = [
 { name: 'About Us', href: '#about' },
 { name: 'Admissions', href: '#admissions' },
 { name: 'Academic Programs', href: '#programs' },
 { name: 'Campus Life', href: '#campus' },
 { name: 'Research', href: '#research' },
 { name: 'Alumni', href: '#alumni' }
 ];
 const studentServices = [
 { name: 'Student Portal', href: '#portal' },
 { name: 'Library Services', href: '#library' },
 { name: 'Career Services', href: '#career' },
 { name: 'Health Center', href: '#health' },
 { name: 'Housing', href: '#housing' },
 { name: 'Financial Aid', href: '#financial' }
 ];
const resources = [
 { name: 'Academic Calendar', href: '#calendar' },
 { name: 'Course Catalog', href: '#catalog' },
 { name: 'Faculty Directory', href: '#faculty' },
 { name: 'Campus Map', href: '#map' },
 { name: 'News & Events', href: '#news' },
 { name: 'Contact Us', href: '#contact' }
 ];
 const socialLinks = [
 { name: 'Facebook', icon: 'fab fa-facebook-f', href: '#facebook', color: 'social-facebook' },
 { name: 'Twitter', icon: 'fab fa-twitter', href: '#twitter', color: 'social-twitter' },
 { name: 'Instagram', icon: 'fab fa-instagram', href: '#instagram', color: 'social-instagram' },
 { name: 'LinkedIn', icon: 'fab fa-linkedin-in', href: '#linkedin', color: 'social-linkedin' },
 { name: 'YouTube', icon: 'fab fa-youtube', href: '#youtube', color: 'social-youtube' },
 { name: 'WhatsApp', icon: 'fab fa-whatsapp', href: '#whatsapp', color: 'social-whatsapp' }
 ];
 return (
 <footer className="footer">
 {/* Main Footer Content */}
 <div className="footer-main">
 <div className="footer-container">
 {/* University Info Section */}
 <div className="footer-section footer-about">
 <div className="footer-logo">
 <div className="logo-icon">
 <i className="fas fa-university"></i>
 </div>
 <h3>Excellence University</h3>
 </div>
 <p className="footer-description">
 Empowering minds, shaping futures. Excellence University has been a beacon of 
academic excellence and innovation for over 50 years, preparing students to 
lead and succeed in a rapidly changing world.
 </p>
 <div className="contact-info">
 <div className="contact-item">
 <i className="fas fa-map-marker-alt"></i>
 <span>123 University Avenue, Academic City, AC 12345</span>
 </div>
 <div className="contact-item">
 <i className="fas fa-phone"></i>
 <span>+1 (555) 123-4567</span>
 </div>
<div className="contact-item">
 <i className="fas fa-envelope"></i>
 <span>info@excellenceuniversity.edu</span>
 </div>
 </div>
 </div>
 {/* Quick Links */}
 <div className="footer-section">
 <h4 className="footer-title">Quick Links</h4>
 <ul className="footer-links">
 {quickLinks.map((link, index) => (
 <li key={index}>
 <a href={link.href} className="footer-link">
 <i className="fas fa-chevron-right"></i>
 {link.name}
 </a>
 </li>
 ))}
 </ul>
 </div>
 {/* Student Services */}
 <div className="footer-section">
 <h4 className="footer-title">Student Services</h4>
 <ul className="footer-links">
 {studentServices.map((service, index) => (
 <li key={index}>
 <a href={service.href} className="footer-link">
 <i className="fas fa-chevron-right"></i>
 {service.name}
 </a>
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
 <a href={resource.href} className="footer-link">
 <i className="fas fa-chevron-right"></i>
 {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Newsletter Signup */}
          <div className="footer-section footer-newsletter">
            <h4 className="footer-title">Stay Connected</h4>
            <p className="newsletter-description">
              Subscribe to our newsletter for the latest updates, events, and announcements.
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
                  <i className="fas fa-check-circle"></i>
                  Successfully subscribed!
                </div>
              )}
            </form>
            {/* Social Media Links */}
            <div className="social-media">
              <h5>Follow Us</h5>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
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
 {/* Accreditation Section */}
 <div className="footer-accreditation">
 <div className="footer-container">
 <div className="accreditation-content">
 <h4>Accreditations & Affiliations</h4>
 <div className="accreditation-logos">
 <div className="accreditation-item">
 <div className="accreditation-logo">
 <i className="fas fa-certificate"></i>
 </div>
 <span>NAAC A++</span>
 </div>
 <div className="accreditation-item">
 <div className="accreditation-logo">
 <i className="fas fa-award"></i>
 </div>
 <span>UGC Approved</span>
 </div>
 <div className="accreditation-item">
 <div className="accreditation-logo">
 <i className="fas fa-medal"></i>
 </div>
 <span>NBA Accredited</span>
 </div>
 <div className="accreditation-item">
 <div className="accreditation-logo">
 <i className="fas fa-globe"></i>
 </div>
 <span>ISO 9001:2015</span>
 </div>
 </div>
 </div>
 </div>
 </div>
{/* Bottom Footer */}
 <div className="footer-bottom">
 <div className="footer-container">
 <div className="footer-bottom-content">
 <div className="copyright">
 <p>&copy; 2024 Excellence University. All rights reserved.</p>
 </div>
 <div className="footer-bottom-links">
 <a href="#privacy" className="bottom-link">Privacy Policy</a>
 <a href="#terms" className="bottom-link">Terms of Service</a>
 <a href="#accessibility" className="bottom-link">Accessibility</a>
 <a href="#sitemap" className="bottom-link">Sitemap</a>
 </div>
 </div>
 </div>
 </div>
 </footer>
 );
 };
 export default Footer;