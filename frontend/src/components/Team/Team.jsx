import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Team.css';

import vikramImg from '../../assets/Team-photos/Vikram.png';

const teamMembers = [
    {
        name: 'Vikram Lale',
        role: 'Full Stack & App Developer',
        skills: ['MERN Stack', 'App Development', 'Flutter'],
        image: vikramImg,
        social: {
            github: 'https://github.com/Vikram7007w',
            linkedin: 'https://www.linkedin.com/in/vikram-lale-a54a0b31a',
            twitter: 'https://www.linkedin.com/in/vikram-lale-a54a0b31a'
        }
    },
    {
        name: 'Priya Sharma',
        role: 'UI/UX Designer',
        skills: ['Figma', 'Framer', 'Adobe XD'],
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
        social: {
            github: '#',
            linkedin: '#',
            twitter: '#'
        }
    }
];

const Team = () => {
    return (
        <section id="team" className="team">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Meet Our <span className="gradient-text">Experts</span></h2>
                    <p className="section-subtitle">
                        The brilliant minds driving innovation and building our visionary products.
                    </p>
                </motion.div>

                <div className="team-grid">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            className="team-card"
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="member-image">
                                <img src={member.image} alt={member.name} />
                                <div className="member-social">
                                    <a href={member.social.linkedin}><FaLinkedinIn /></a>
                                    <a href={member.social.github}><FaGithub /></a>
                                    <a href={member.social.twitter}><FaTwitter /></a>
                                </div>
                            </div>
                            <div className="member-info">
                                <h3>{member.name}</h3>
                                <h4 className="gradient-text">{member.role}</h4>
                                <div className="member-skills-container">
                                    {member.skills.map((skill, idx) => (
                                        <span key={idx} className="skill-badge">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
