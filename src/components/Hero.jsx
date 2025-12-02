import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../data';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="overlay"></div>
        <img src="/assets/hero-bg.png" alt="Background" />
      </div>
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <h1 className="headline">
            Service so good, <br />
            you'll wonder if it's <span className="gradient-text">real.</span>
          </h1>
          <p className="subheadline">{content.hero.subheadline}</p>
          <div className="cta-group">
            <a href="#request-service" className="btn btn-primary">{content.hero.cta}</a>
            <a href="#about" className="btn btn-secondary">Learn More</a>
          </div>
        </motion.div>
      </div>
      <style>{`
        .hero {
          position: relative;
          height: 100vh;
          min-height: 700px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }
        .hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.6));
        }
        .hero-content {
          position: relative;
          z-index: 1;
          width: 100%;
        }
        .hero-text {
          max-width: 700px;
        }
        .headline {
          font-size: 4.5rem;
          line-height: 1.1;
          font-weight: 800;
          margin-bottom: 1.5rem;
          letter-spacing: -1px;
        }
        .subheadline {
          font-size: 1.25rem;
          color: var(--color-text-muted);
          margin-bottom: 2.5rem;
          max-width: 550px;
          font-weight: 300;
        }
        .cta-group {
          display: flex;
          gap: 1rem;
        }
        @media (max-width: 768px) {
          .headline { font-size: 2.8rem; }
          .hero { min-height: 600px; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
