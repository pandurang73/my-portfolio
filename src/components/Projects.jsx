import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "Civic Issue Reporting System",
            category: "Public Link",
            description: "Integrated real-time geolocation detection and automated issue categorization. Tech Stack: Python, Django, Google Maps API, MySQL, HTML/CSS, Bootstrap.",
            year: "2024"
        },
        {
            title: "Travel Exploration Web Application",
            category: "Wanderlust",
            description: "Developed a full-stack travel web app to explore destinations, book stays, and plan personalized trips. Integrated interactive maps and reviews.",
            year: "2024"
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ marginBottom: '4rem' }}
                >
                    <span className="section-title">Selected Work</span>
                </motion.div>

                <div className="grid-2">
                    {projects.map((project, index) => (
                        <motion.a
                            href="#"
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="project-card"
                        >
                            <div className="project-header">
                                <h3 className="project-title">{project.title}</h3>
                                <ArrowUpRight size={24} style={{ color: 'var(--accent-secondary)' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{project.description}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                    <span className="project-cat">{project.category}</span>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{project.year}</span>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
