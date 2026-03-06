import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageCircle, FiHeart, FiClock } from 'react-icons/fi';
import './Blog.css';

const posts = [
    {
        id: 1,
        category: 'Tutorials',
        title: 'Mastering the MERN Stack in 2024',
        excerpt: 'A comprehensive guide to building scalable full-stack applications with MongoDB, Express, React, and Node.js.',
        author: 'Vikram Lale',
        date: 'Oct 24, 2024',
        readTime: '8 min read',
        likes: 124,
        comments: 32,
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600'
    },
    {
        id: 2,
        category: 'Startup Journey',
        title: 'From 0 to 10k MRR: Our Honest Journey',
        excerpt: 'The hard lessons, the wins, and exactly how we scaled our developer community from scratch.',
        author: 'Priya Sharma',
        date: 'Nov 02, 2024',
        readTime: '12 min read',
        likes: 342,
        comments: 89,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600'
    },
    {
        id: 3,
        category: 'AI Tools',
        title: 'Top 10 AI Extensions Every Developer Needs',
        excerpt: 'Boost your coding speed tenfold with these incredible artificial intelligence IDE extensions.',
        author: 'Rahul Desai',
        date: 'Nov 15, 2024',
        readTime: '5 min read',
        likes: 89,
        comments: 14,
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600'
    }
];

const Blog = () => {
    return (
        <section className="blog">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Latest <span className="gradient-text">Articles</span></h2>
                    <p className="section-subtitle">
                        Insights, tutorials, and stories from our engineering team and startup journey.
                    </p>
                </motion.div>

                <div className="blog-grid">
                    {posts.map((post, index) => (
                        <motion.div
                            className="blog-card"
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="blog-image">
                                <img src={post.image} alt={post.title} />
                                <span className="blog-category">{post.category}</span>
                            </div>
                            <div className="blog-content">
                                <div className="blog-meta-top">
                                    <span className="blog-date">{post.date}</span>
                                    <span className="blog-read"><FiClock /> {post.readTime}</span>
                                </div>
                                <h3 className="blog-title">{post.title}</h3>
                                <p className="blog-excerpt">{post.excerpt}</p>
                                <div className="blog-footer">
                                    <span className="blog-author by">By {post.author}</span>
                                    <div className="blog-stats">
                                        <span className="stat-icon"><FiHeart /> {post.likes}</span>
                                        <span className="stat-icon"><FiMessageCircle /> {post.comments}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
