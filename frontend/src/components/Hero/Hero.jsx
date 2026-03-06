import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title animate-up delay-1">
                        Build the Future with <br />
                        <span className="gradient-text">Unstoppable Innovation</span>
                    </h1>
                    <p className="hero-subtitle animate-up delay-2">
                        Supercharge your startup's growth with our all-in-one modern platform.
                        Designed for visionaries who want to create beautiful and fast scalable applications.
                    </p>
                    <div className="hero-buttons animate-up delay-3">
                        <button className="btn-primary">Start Free Trial</button>
                        <button className="btn-secondary">Watch Demo</button>
                    </div>

                    <div className="stats-row animate-up delay-3">
                        <div className="stat">
                            <h3>10k+</h3>
                            <p>Active Users</p>
                        </div>
                        <div className="stat">
                            <h3>99.9%</h3>
                            <p>Uptime</p>
                        </div>
                        <div className="stat">
                            <h3>24/7</h3>
                            <p>Support</p>
                        </div>
                    </div>
                </div>

                <div className="hero-image animate-up delay-2">
                    <div className="glass-card main-glass">
                        <div className="glass-header">
                            <div className="dots">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                        <div className="glass-body">
                            <div className="mock-chart">
                                <div className="bar b1"></div>
                                <div className="bar b2"></div>
                                <div className="bar b3"></div>
                                <div className="bar b4"></div>
                                <div className="bar b5"></div>
                            </div>
                            <div className="mock-text"></div>
                            <div className="mock-text short"></div>
                        </div>
                    </div>

                    <div className="glass-card float-card float-1">
                        <h4>Growth</h4>
                        <div className="growth-text">+124% 🚀</div>
                    </div>
                    <div className="glass-card float-card float-2">
                        <div className="circle-avatar"></div>
                        <div className="float-row">
                            <div className="line"></div>
                            <div className="line short"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Gradients */}
            <div className="bg-glow blob-1"></div>
            <div className="bg-glow blob-2"></div>
        </section>
    );
};

export default Hero;
