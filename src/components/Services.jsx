import React from 'react';
import { content } from '../data';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ClipboardList, MessageSquare, Wrench } from 'lucide-react';

const icons = [ClipboardList, MessageSquare, Wrench];

const Services = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="services" className="section-padding services-section">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">Our <span className="gradient-text">Process</span></h2>
                    <p className="section-desc">How we deliver legendary service.</p>
                </div>

                <div ref={ref} className="services-list">
                    {content.services.map((service, index) => {
                        const Icon = icons[index] || Wrench;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="glass-panel service-item"
                            >
                                <div className="service-icon">
                                    <Icon size={40} color="white" />
                                </div>
                                <div className="service-content">
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            <style>{`
        .services-section {
          background: linear-gradient(to bottom, var(--color-bg), var(--color-surface));
        }
        .services-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 900px;
          margin: 0 auto;
        }
        .service-item {
          display: flex;
          align-items: center;
          padding: 2.5rem;
          gap: 2.5rem;
          transition: transform 0.3s ease;
        }
        .service-item:hover {
          transform: scale(1.02);
          border-color: rgba(255, 255, 255, 0.2);
        }
        .service-icon {
          flex-shrink: 0;
          width: 80px;
          height: 80px;
          border-radius: 20px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 20px rgba(255, 87, 34, 0.3);
        }
        .service-content h3 {
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
          color: var(--color-text);
          font-weight: 700;
        }
        .service-content p {
          color: var(--color-text-muted);
          font-size: 1.1rem;
        }
        @media (max-width: 768px) {
          .service-item {
            flex-direction: column;
            text-align: center;
            padding: 2rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Services;
