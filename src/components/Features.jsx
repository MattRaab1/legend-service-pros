import React from 'react';
import { Building, Zap, DollarSign, ShieldCheck } from 'lucide-react';
import { content } from '../data';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const icons = [Building, Zap, DollarSign, ShieldCheck];

const Features = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="features" className="section-padding">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">What Makes Us <span className="gradient-text">Different</span></h2>
                    <p className="section-desc">You need a partner that understands your world, it’s all we do.</p>
                </div>

                <div ref={ref} className="grid-3 features-grid">
                    {content.features.map((feature, index) => {
                        const Icon = icons[index] || Building;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="glass-panel feature-card"
                            >
                                <div className="icon-wrapper">
                                    <Icon size={32} color="var(--color-primary)" />
                                </div>
                                <h3>{feature}</h3>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            <style>{`
        .mb-5 { margin-bottom: 4rem; }
        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .section-desc {
          color: var(--color-text-muted);
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.1rem;
        }
        .features-grid {
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }
        .feature-card {
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-10px);
          border-color: var(--color-primary);
        }
        .icon-wrapper {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(255, 87, 34, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          transition: background 0.3s ease;
        }
        .feature-card:hover .icon-wrapper {
          background: rgba(255, 87, 34, 0.2);
        }
        .feature-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.4;
        }
      `}</style>
        </section>
    );
};

export default Features;
