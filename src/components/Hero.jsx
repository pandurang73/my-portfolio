import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="hero-label">Pandurang Mhaske</span>
                        <h1 className="hero-title">
                            Full Stack Developer
                        </h1>
                        <p className="hero-desc">
                            I am a fresher and a keen problem solver with strong interest in data, technology, and AI. I enjoy collecting, analyzing, and visualizing information to find practical solutions.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#projects" className="btn btn-primary">
                                View Work
                                <ArrowRight size={18} />
                            </a>
                            <a href="#contact" className="btn" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }}>
                                Contact Me
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
