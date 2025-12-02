import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <div className="grid-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-title">About Me</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div style={{ marginBottom: '4rem' }}>
                            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ width: '30px', height: '2px', background: 'var(--accent-primary)' }}></span>
                                Education
                            </h3>

                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <h4 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#fff' }}>B.P.H.E. Society's Ahmednagar College</h4>
                                        <span style={{ color: 'var(--accent-secondary)', fontWeight: '500' }}>Aug 2022 – July 2025</span>
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>B.Sc. Computer Science | Cumulative GPA: 8.43</p>
                                    <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem' }}>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                            <strong style={{ color: '#fff' }}>Relevant Coursework:</strong> Data Analysis, Software Engineering, Operating Systems, DBMS, Computer Networks
                                        </p>
                                    </div>
                                </div>

                                <div className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#fff' }}>Art's, Commerce and Science College Bhende</h4>
                                        <span style={{ color: 'var(--text-secondary)' }}>Jun 2021 - Mar 2022</span>
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)' }}>HSC (70%)</p>
                                </div>

                                <div className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#fff' }}>New English School Tamaswadi</h4>
                                        <span style={{ color: 'var(--text-secondary)' }}>Jun 2019 - Mar 2020</span>
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)' }}>SSC (85.40%)</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ width: '30px', height: '2px', background: 'var(--accent-primary)' }}></span>
                                Activities
                            </h3>

                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <h4 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#fff' }}>NSS Volunteer | Ahmednagar College</h4>
                                        <span style={{ color: 'var(--accent-secondary)', fontWeight: '500' }}>Jan 2023 – July 2025</span>
                                    </div>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.5rem' }}>
                                        {['Organized and participated in college and village-level social service programs.',
                                            'Collaborated with local authorities for public welfare and cleanliness projects.',
                                            'Conducted awareness sessions on health, environment, and civic responsibilities.'].map((item, i) => (
                                                <li key={i} style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                                                    <span style={{ color: 'var(--accent-primary)', marginTop: '5px' }}>▹</span>
                                                    {item}
                                                </li>
                                            ))}
                                    </ul>
                                </div>

                                <div className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        <h4 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#fff' }}>Naukri.com NCAT 2025</h4>
                                        <span style={{ color: 'var(--accent-secondary)', fontWeight: '500' }}>June 2025</span>
                                    </div>
                                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                                        Secured <strong style={{ color: '#fff' }}>All India Rank 359</strong> in the National Career Assessment Test organized by Naukri.com, demonstrating strong aptitude and technical skills.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
