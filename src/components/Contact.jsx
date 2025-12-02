import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container">
                <div style={{ maxWidth: '800px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-title">Contact</span>
                        <h3 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '2rem', lineHeight: '1.1', background: 'linear-gradient(to right, #fff, #b49bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Have a project in mind? <br />
                            <span style={{ color: 'var(--text-secondary)', WebkitTextFillColor: 'var(--text-secondary)' }}>Let's build it together.</span>
                        </h3>

                        <div style={{ marginBottom: '4rem' }}>
                            <a
                                href="mailto:pandurangmhaske111@gmail.com"
                                className="contact-link"
                                style={{ display: 'inline-block', marginBottom: '1rem', fontSize: '2rem', fontWeight: '600' }}
                            >
                                pandurangmhaske111@gmail.com
                            </a>
                            <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>
                                +91 9767310778
                            </p>
                        </div>

                        <div className="contact-grid">
                            <div>
                                <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Socials</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <a href="#" className="nav-link" style={{ fontSize: '1.1rem' }}>GitHub</a>
                                    <a href="#" className="nav-link" style={{ fontSize: '1.1rem' }}>LinkedIn</a>
                                </div>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Location</h4>
                                <p style={{ color: '#fff', fontSize: '1.1rem' }}>Ahilyanagar, MH</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
