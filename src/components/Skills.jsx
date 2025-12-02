import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skills = [
        { category: "Languages & Frameworks", items: "HTML/CSS/Bootstrap, JavaScript, ReactJS, Python, Django, REST/FAST API" },
        { category: "Data & AI", items: "NumPy, Pandas, Generative AI" },
        { category: "Databases", items: "MySQL, MongoDB" },
        { category: "Tools & Platforms", items: "AWS Services, Git, Linux" },
        { category: "Soft Skills", items: "Problem Solving, Team Collaboration, Analytical Thinking, Curiosity for Learning, Innovation" }
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <div className="grid-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-title">Expertise</span>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '1rem', background: 'linear-gradient(to right, #fff, #b49bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Technical Proficiency <br /> & Soft Skills
                        </h2>
                    </motion.div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                        {skills.map((group, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="skill-category"
                            >
                                <h3 className="skill-title">{group.category}</h3>
                                <div className="skill-list">
                                    {group.items.split(', ').map((item, i) => (
                                        <span key={i} className="skill-tag">{item}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
