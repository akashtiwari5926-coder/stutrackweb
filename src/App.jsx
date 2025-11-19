import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import ProblemSolution from './components/ProblemSolution';
import Features from './components/Features';
import GrowthLoop from './components/GrowthLoop';
import Community from './components/Community';
import PricingFAQ from './components/PricingFAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <ProblemSolution />
        <Features />
        <GrowthLoop />
        <Community />
        <PricingFAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
