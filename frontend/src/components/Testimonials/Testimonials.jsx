import React from 'react';
import './Testimonials.css';

const testimonialsData = [
    {
        name: 'Sarah Jenkins',
        role: 'CEO at TechFlow',
        content: 'NovaStart completely transformed how we build and launch products. We shaved months off our development cycle.',
        initials: 'SJ',
        color: '#6366f1'
    },
    {
        name: 'Michael Chen',
        role: 'Founder of DesignHub',
        content: 'The most beautiful and easy-to-use platform I have ever worked with. The design alone is worth it.',
        initials: 'MC',
        color: '#ec4899'
    },
    {
        name: 'Elena Rodriguez',
        role: 'VP Engineering, StartupX',
        content: 'Scaling has never been this simple. We went from 1k to 100k users seamlessly without breaking a sweat.',
        initials: 'ER',
        color: '#10b981'
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="testimonials">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Loved by <span className="gradient-text">Founders</span></h2>
                    <p className="section-subtitle">
                        Don't just take our word for it. See what our community of builders and creators have to say.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonialsData.map((t, idx) => (
                        <div className="testimonial-card" key={idx}>
                            <div className="quote-mark">"</div>
                            <p className="testimonial-content">{t.content}</p>
                            <div className="testimonial-author">
                                <div className="author-avatar" style={{ background: t.color }}>
                                    {t.initials}
                                </div>
                                <div className="author-info">
                                    <h4>{t.name}</h4>
                                    <p>{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
