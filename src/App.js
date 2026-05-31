import React from 'react';
import './styles/globals.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import Products from './components/Products';
import Dosing from './components/Dosing';
import FAQ from './components/FAQ';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <Benefits />
      <HowItWorks />
      <Products />
      <Dosing />
      <FAQ />
      <CTABanner />
      <Footer />
    </>
  );
}

export default App;