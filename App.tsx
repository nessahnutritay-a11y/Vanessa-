
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GiftSection from './components/GiftSection';
import ProblemSection from './components/ProblemSection';
import ProductDetails from './components/ProductDetails';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <GiftSection />
      <ProblemSection />
      <ProductDetails />
      <Testimonials />
      <About />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;
