import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme, activeTab, setActiveTab }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <div className="logo">
                    <img src="/logo.png" alt="Company Logo" className="logo-img" />
                    <span className="logo-text"><span className="gradient-text">Nova</span>Start</span>
                </div>

                <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                    <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
                    <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
                    <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
                </div>

                <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    <li><a href="#home" className={activeTab === 'home' ? 'active-link' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('home'); setMenuOpen(false); }}>Home</a></li>
                    <li><a href="#projects" className={activeTab === 'projects' ? 'active-link' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('projects'); setMenuOpen(false); }}>Projects</a></li>
                    <li><a href="#book-project" className={activeTab === 'book-project' ? 'active-link' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('book-project'); setMenuOpen(false); }}>Book Project</a></li>
                    <li><a href="#about" className={activeTab === 'about' ? 'active-link' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('about'); setMenuOpen(false); }}>About</a></li>
                    <li className="theme-toggle" onClick={toggleTheme}>
                        {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
                    </li>
                    <li><a href="#book-project" className="btn btn-nav" onClick={(e) => { e.preventDefault(); setActiveTab('book-project'); setMenuOpen(false); }}>Book a Demo</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
