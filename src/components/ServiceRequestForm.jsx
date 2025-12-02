import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const ServiceRequestForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        property: '',
        serviceType: 'HVAC',
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send data to a backend
        console.log('Form submitted:', formData);
        alert('Thank you! Your service request has been received. We will contact you shortly.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            property: '',
            serviceType: 'HVAC',
            description: ''
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="request-service" className="section-padding">
            <div className="container">
                <div className="form-wrapper glass-panel">
                    <div className="form-content">
                        <div className="text-center mb-4">
                            <h2 className="section-title">Request <span className="gradient-text">Service</span></h2>
                            <p className="section-desc">Tell us what you need, and we'll get to work.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="service-form">
                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="property">Property Name</label>
                                    <input
                                        type="text"
                                        id="property"
                                        name="property"
                                        value={formData.property}
                                        onChange={handleChange}
                                        placeholder="Sunset Apartments"
                                    />
                                </div>
                                <div className="form-group full-width">
                                    <label htmlFor="serviceType">What's Wrong?</label>
                                    <select
                                        id="serviceType"
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                    >
                                        <option value="Warm Air">Unit Blowing Warm Air</option>
                                        <option value="Not Turning On">Unit Not Turning On</option>
                                        <option value="Water Leak">Water Leaking</option>
                                        <option value="Noise">Loud Noises / Vibration</option>
                                        <option value="Thermostat">Thermostat Issue</option>
                                        <option value="Maintenance">Routine Maintenance</option>
                                        <option value="Other">Other (Describe Below)</option>
                                    </select>
                                </div>
                                <div className="form-group full-width">
                                    <label htmlFor="description">Description of Issue</label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                        rows="4"
                                        placeholder="Please describe the issue in detail..."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="form-actions">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="btn btn-primary submit-btn"
                                >
                                    <Send size={20} />
                                    Submit Request
                                </motion.button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <style>{`
        .form-wrapper {
          max-width: 800px;
          margin: 0 auto;
          padding: 3rem;
          background: linear-gradient(145deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9));
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .full-width {
          grid-column: 1 / -1;
        }
        label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-muted);
          margin-left: 0.5rem;
        }
        input, select, textarea {
          width: 100%;
          padding: 0.8rem 1rem;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: white;
          font-family: var(--font-main);
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--color-primary);
          background: rgba(15, 23, 42, 0.8);
          box-shadow: 0 0 0 3px rgba(255, 87, 34, 0.1);
        }
        select {
          cursor: pointer;
        }
        select option {
          background-color: var(--color-bg);
          color: white;
        }
        .form-actions {
          display: flex;
          justify-content: center;
        }
        .submit-btn {
          width: 100%;
          gap: 0.5rem;
          font-size: 1.1rem;
        }
        @media (max-width: 768px) {
          .form-wrapper { padding: 2rem 1.5rem; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </section>
    );
};

export default ServiceRequestForm;
