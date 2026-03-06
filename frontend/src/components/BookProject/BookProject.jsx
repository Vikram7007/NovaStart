import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { IoRocketOutline } from "react-icons/io5";
import './BookProject.css';

const BookProject = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        contactNumber: '',
        emailAddress: '',
        instituteOrCompany: '',
        projectTitle: '',
        projectDescription: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert("Request Submitted Successfully!");
        setFormData({
            fullName: '',
            contactNumber: '',
            emailAddress: '',
            instituteOrCompany: '',
            projectTitle: '',
            projectDescription: ''
        });
    };

    return (
        <section id="book-project" className="book-project">
            <div className="container">
                <motion.div
                    className="section-header book-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        <span className="blue-gradient-text">Let's Build Something Exceptional Together</span> <span className="rocket-icon">🚀</span>
                    </h2>
                    <p className="section-subtitle">
                        Have a project in mind? Whether it's AI, Web, or Mobile — share your vision, and our team will turn it into a high-impact product.
                    </p>
                </motion.div>

                <div className="book-project-container">
                    <motion.div
                        className="form-container"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" required />
                            </div>
                            <div className="form-group">
                                <label>Contact Number</label>
                                <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder="Enter your contact number" required />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" name="emailAddress" value={formData.emailAddress} onChange={handleChange} placeholder="Enter your email" required />
                            </div>
                            <div className="form-group">
                                <label>College / Company / Institute</label>
                                <input type="text" name="instituteOrCompany" value={formData.instituteOrCompany} onChange={handleChange} placeholder="e.g. CSMSS College / XYZ Corp" required />
                            </div>
                            <div className="form-group">
                                <label>Project Title</label>
                                <input type="text" name="projectTitle" value={formData.projectTitle} onChange={handleChange} placeholder="Enter project name" required />
                            </div>
                            <div className="form-group">
                                <label>Project Description</label>
                                <textarea name="projectDescription" value={formData.projectDescription} onChange={handleChange} placeholder="Briefly describe your project idea..." rows="4" required></textarea>
                            </div>
                            <button type="submit" className="submit-btn box-shadow-blue">
                                <FiMail className="btn-icon" /> Submit Request
                            </button>
                            <p className="response-time">💬 We usually respond within <span>24 hours</span>.</p>
                        </form>
                    </motion.div>

                    <motion.div
                        className="contact-info-container"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <div className="contact-card">
                            <h3>Get in Touch</h3>
                            <p>Reach out directly through email, WhatsApp, or our professional profiles.</p>

                            <div className="contact-links">
                                <a href="mailto:support@kodeneurons.tech" className="contact-link">
                                    <FiMail className="icon-margin" /> support@kodeneurons.tech
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                                    <FiLinkedin className="icon-margin" /> LinkedIn
                                </a>
                                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="contact-link">
                                    <FaWhatsapp className="icon-margin" /> WhatsApp
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BookProject;
