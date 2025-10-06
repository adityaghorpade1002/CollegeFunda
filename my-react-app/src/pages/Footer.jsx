import React, { useState, useEffect } from 'react';
import './Footer.css';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setEmail('');
            setTimeout(() => setIsSubscribed(false), 3000);
        }
    };

    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    const quickLinks = [
        { name: 'About Us', href: '#about' },
        { name: 'Find Colleges', href: '#colleges' },
        { name: 'Admission Help', href: '#admissions' },
        { name: 'Success Stories', href: '#stories' },
        { name: 'News & Articles', href: '#news' }
    ];

    const resources = [
        { name: 'Exam Calendar', href: '#exams' },
        { name: 'College Reviews', href: '#reviews' },
        { name: 'Career Counseling', href: '#career' },
        { name: 'FAQs', href: '#faq' },
        { name: 'Contact Us', href: '#contact' }
    ];

    const socialLinks = [
        { name: 'Facebook', icon: 'fab fa-facebook-f', href: '#facebook', color: 'social-facebook' },
        { name: 'Twitter', icon: 'fab fa-twitter', href: '#twitter', color: 'social-twitter' },
        { name: 'Instagram', icon: 'fab fa-instagram', href: '#instagram', color: 'social-instagram' },
        { name: 'LinkedIn', icon: 'fab fa-linkedin-in', href: '#linkedin', color: 'social-linkedin' }
    ];

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-container">
                    <div className="footer-section footer-about">
                        <div className="footer-logo">
                            <div className="logo-icon">
                                <i className="fas fa-graduation-cap"></i>
                            </div>
                            <h3>CollegeFunda</h3>
                        </div>
                        <p className="footer-description">
                            Your one-stop destination for finding the best colleges and career paths. We help students make informed decisions.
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

                    <div className="footer-section">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="footer-link">
                                        <i className="fas fa-angle-right"></i>
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Resources</h4>
                        <ul className="footer-links">
                            {resources.map((resource, index) => (
                                <li key={index}>
                                    <a href={resource.href} className="footer-link">
                                        <i className="fas fa-angle-right"></i>
                                        {resource.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-section footer-newsletter">
                        <h4 className="footer-title">Stay Updated</h4>
                        <p className="newsletter-description">
                            Subscribe for the latest college news, and application deadlines.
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
                                    {isSubscribed ? <i className="fas fa-check"></i> : <i className="fas fa-paper-plane"></i>}
                                </button>
                            </div>
                            {isSubscribed && (
                                <div className="success-message">
                                    <i className="fas fa-check-circle"></i>
                                    Subscribed!
                                </div>
                            )}
                        </form>
                        <div className="social-media">
                            <h5>Follow Us</h5>
                            <div className="social-links">
                                {socialLinks.map((social, index) => (
                                    <a key={index} href={social.href} className={`social-link ${social.color}`} title={social.name}>
                                        <i className={social.icon}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-container">
                    <div className="footer-bottom-content">
                        <div className="copyright">
                            <p>&copy; {new Date().getFullYear()} CollegeFunda. All Rights Reserved.</p>
                        </div>
                        <div className="footer-bottom-links">
                            <a href="#privacy" className="bottom-link">Privacy Policy</a>
                            <a href="#terms" className="bottom-link">Terms of Use</a>
                            <a href="#sitemap" className="bottom-link">Sitemap</a>
                        </div>
                    </div>
                </div>
            </div>

            {isVisible && (
                <button onClick={scrollToTop} className="scroll-to-top">
                    <i className="fas fa-arrow-up"></i>
                </button>
            )}
        </footer>
    );
};

export default Footer;
