import React from 'react';
import { content } from '../data';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.8 }}
                    className="glass-panel about-card"
                >
                    <div className="about-content text-center">
                        <h2 className="section-title mb-4">The <span className="gradient-text">Legend</span> Story</h2>
                        <h3 className="about-subtitle">{content.about.title}</h3>
                        <p className="about-desc">{content.about.description}</p>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <span className="stat-number">35+</span>
                                <span className="stat-label">Years Experience</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Employee Owned</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Apartment Focused</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
            <style>{`
        .about-section {
          position: relative;
        }
        .about-card {
          padding: 4rem 2rem;
          max-width: 1000px;
          margin: 0 auto;
          background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
        }
        .mb-4 { margin-bottom: 2rem; }
        .about-subtitle {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }
        .about-desc {
          font-size: 1.2rem;
          line-height: 1.8;
          color: var(--color-text-muted);
          max-width: 800px;
          margin: 0 auto 3rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 3rem;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1;
          margin-bottom: 0.5rem;
        }
        .stat-label {
          font-size: 1rem;
          color: var(--color-text);
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
        </section>
    );
};

export default About;
