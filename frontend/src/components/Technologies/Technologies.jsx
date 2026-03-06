import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJava, FaPhp, FaMobileAlt } from 'react-icons/fa';
import { SiMongodb, SiFlutter } from 'react-icons/si';
import './Technologies.css';

const techStack = [
    {
        id: 1,
        title: 'MERN Stack',
        icon: <FaReact />,
        description: 'Full-stack web applications using MongoDB, Express, React, and Node.js for scalability.',
        color: '#61DAFB'
    },
    {
        id: 2,
        title: 'Java Development',
        icon: <FaJava />,
        description: 'Robust, secure, and high-performance enterprise-level systems built with Java.',
        color: '#f89820'
    },
    {
        id: 3,
        title: 'App Development',
        icon: <FaMobileAlt />,
        description: 'Beautiful native and cross-platform mobile applications tailored for your business.',
        color: '#a855f7'
    },
    {
        id: 4,
        title: 'Flutter',
        icon: <SiFlutter />,
        description: 'Next-generation natively compiled applications for mobile, web, and desktop.',
        color: '#02569B'
    },
    {
        id: 5,
        title: 'PHP Backend',
        icon: <FaPhp />,
        description: 'Dynamic server-side scripting to build interactive and scalable web platforms.',
        color: '#777BB4'
    },
    {
        id: 6,
        title: 'MongoDB',
        icon: <SiMongodb />,
        description: 'Flexible NoSQL database built for modern applications and powerful data management.',
        color: '#47A248'
    }
];

const Technologies = () => {
    const [activeTech, setActiveTech] = useState(null);

    return (
        <section className="technologies" id="technologies">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="pill pulse-pill mx-auto">
                        <span className="pill-dot" style={{ background: '#3b82f6' }}></span> Tech Stack
                    </div>
                    <h2 className="section-title">Our <span className="gradient-text">Technologies</span></h2>
                    <p className="section-subtitle">
                        We use cutting-edge modern tools and frameworks to deliver reliable, high-performance solutions.
                    </p>
                </motion.div>

                <div className="tech-grid">
                    {techStack.map((tech, index) => (
                        <motion.div
                            className={`tech-card ${activeTech === tech.id ? 'active' : ''}`}
                            key={tech.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            onMouseEnter={() => setActiveTech(tech.id)}
                            onMouseLeave={() => setActiveTech(null)}
                            style={{ '--tech-color': tech.color }}
                        >
                            <div className="tech-icon-wrapper">
                                <div className="tech-icon">{tech.icon}</div>
                                <div className="tech-glow"></div>
                            </div>
                            <h3>{tech.title}</h3>
                            <p>{tech.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Technologies;
