import React from 'react';
import { content } from '../data';
import { Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-cta">
                        <h2>{content.footerCta}</h2>
                        <div className="contact-info">
                            <a href={`tel:${content.contact.phone}`} className="contact-link">
                                <Phone size={24} />
                                <span>{content.contact.phone}</span>
                            </a>
                            <a href={`mailto:${content.contact.email}`} className="contact-link">
                                <Mail size={24} />
                                <span>{content.contact.email}</span>
                            </a>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} {content.companyName}. All rights reserved.</p>
                    </div>
                </div>
            </div>
            <style>{`
        .footer {
          background: #020617;
          padding: 5rem 0 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .footer-cta {
          text-align: center;
          margin-bottom: 4rem;
        }
        .footer-cta h2 {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          background: linear-gradient(to right, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
        }
        .contact-info {
          display: flex;
          justify-content: center;
          gap: 3rem;
          flex-wrap: wrap;
        }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--color-primary);
          transition: color 0.3s;
        }
        .contact-link:hover {
          color: var(--color-secondary);
        }
        .footer-bottom {
          text-align: center;
          color: var(--color-text-muted);
          font-size: 0.9rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        @media (max-width: 768px) {
          .contact-info {
            flex-direction: column;
            gap: 1.5rem;
            align-items: center;
          }
          .footer-cta h2 {
            font-size: 1.8rem;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
