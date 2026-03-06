import React from 'react';
import './Features.css';

const featureData = [
    {
        icon: '🚀',
        title: 'Lightning Fast',
        description: 'Built for speed and performance. We ensure your application loads instantly under any condition.'
    },
    {
        icon: '🛡️',
        title: 'Bank-Grade Security',
        description: 'Your data is encrypted at rest and in transit. Feel completely secure with our platform.'
    },
    {
        icon: '📊',
        title: 'Advanced Analytics',
        description: 'Track your growth with our built-in real-time analytics dashboard and reporting tools.'
    },
    {
        icon: '📱',
        title: 'Fully Responsive',
        description: 'Looks perfect on all devices. Write code once and deploy across all modern platforms seamlessly.'
    },
    {
        icon: '⚡',
        title: 'Seamless Integrations',
        description: 'Connect with over 100+ native integrations immediately out of the box with zero configuration.'
    },
    {
        icon: '🤝',
        title: '24/7 Premium Support',
        description: 'Our dedicated team of engineers is available around the clock to help you with any issue.'
    }
];

const Features = () => {
    return (
        <section id="features" className="features">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Why Choose <span className="gradient-text">NovaStart?</span></h2>
                    <p className="section-subtitle">
                        We provide everything you need to launch and scale your business effortlessly,
                        so you can focus on building your product.
                    </p>
                </div>

                <div className="features-grid">
                    {featureData.map((feature, index) => (
                        <div className={`feature-card delay-${(index % 3) + 1}`} key={index}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
