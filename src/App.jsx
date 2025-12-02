import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import About from './components/About';
import ServiceRequestForm from './components/ServiceRequestForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <About />
      <ServiceRequestForm />
      <Footer />
    </div>
  );
}

export default App;
