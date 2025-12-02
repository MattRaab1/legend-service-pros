import React, { useState, useEffect } from 'react';
import { content } from '../data';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <div className="logo">
          <img src="/assets/logo.png" alt="Legend Service Pros" />
          <span>LEGEND <span className="text-primary">SERVICE</span> <span className="text-secondary">PROS</span></span>
        </div>
        <div className="nav-links">
          <a href="#features">Why Us</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </div>
        <a href="#request-service" className="btn btn-primary">{content.hero.cta}</a>
      </div>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          padding: 1rem 0;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 0.5px;
          color: white;
        }
        .logo img {
          height: 45px;
          width: auto;
        }
        .text-primary { color: var(--color-primary); }
        .text-secondary { color: var(--color-secondary); }
        .nav-links {
          display: flex;
          gap: 2.5rem;
        }
        .nav-links a {
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--color-text-muted);
          transition: color 0.3s;
        }
        .nav-links a:hover {
          color: white;
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .logo span { display: none; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
