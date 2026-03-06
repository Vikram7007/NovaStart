import React from 'react';
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src="/logo.png" alt="Company Logo" style={{ height: '40px', borderRadius: '8px' }} />
                            <span className="logo-text"><span className="gradient-text">Nova</span>Start</span>
                        </div>
                        <p className="footer-desc">
                            Your ultimate toolkit for building modern, scalable startup applications. Innovate without limits.
                        </p>
                        <div className="social-links">
                            {/* SVG Gradient Definition for Instagram */}
                            <svg width="0" height="0" style={{ position: 'absolute' }}>
                                <linearGradient id="ig-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop stopColor="#fdf497" offset="0%" />
                                    <stop stopColor="#fd5949" offset="45%" />
                                    <stop stopColor="#d6249f" offset="60%" />
                                    <stop stopColor="#285AEB" offset="90%" />
                                </linearGradient>
                            </svg>
                            <a href="#" className="social-icon twitter" aria-label="Twitter"><FaTwitter /></a>
                            <a href="#" className="social-icon linkedin" aria-label="LinkedIn"><FaLinkedinIn /></a>
                            <a href="#" className="social-icon instagram" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#" className="social-icon github" aria-label="Github"><FaGithub /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Product</h4>
                            <ul>
                                <li><a href="#">Features</a></li>
                                <li><a href="#">Integrations</a></li>
                                <li><a href="#">Pricing</a></li>
                                <li><a href="#">Changelog</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Company</h4>
                            <ul>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Legal</h4>
                            <ul>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Service</a></li>
                                <li><a href="#">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} NovaStart Inc. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Status</a>
                        <span className="separator">•</span>
                        <a href="#">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
