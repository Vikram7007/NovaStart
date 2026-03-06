import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const projects = [
    {
        title: 'AI Chatbot',
        tech: 'Python, React',
        description: 'A sophisticated AI-powered chatbot capable of natural language understanding and context-aware responses.',
        github: '#',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600'
    },
    {
        title: 'Smart E-Commerce',
        tech: 'Next.js, Stripe, Tailwind',
        description: 'A modern e-commerce platform with AI product recommendations and seamless checkout.',
        github: '#',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600'
    },
    {
        title: 'Data Dashboard',
        tech: 'Vue, D3.js, Node.js',
        description: 'Real-time interactive data visualization dashboard for tracking business metrics.',
        github: '#',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Startup Project <span className="gradient-text">Showcase</span></h2>
                    <p className="section-subtitle">
                        Explore the innovative products our team is building to shape the future.
                    </p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            className="project-card"
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                            </div>
                            <div className="project-content">
                                <span className="project-tech">{project.tech}</span>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-links">
                                    <a href={project.github} className="btn-icon"><FiGithub /> Source Code</a>
                                    <a href={project.demo} className="btn-icon primary"><FiExternalLink /> Live Demo</a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
