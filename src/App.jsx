import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AITravelPlanner from './components/AITravelPlanner';
import ExploreAmritsar from './components/ExploreAmritsar';
import FamousFood from './components/FamousFood';
import AIFeatures from './components/AIFeatures';

import VisualShowcase from './components/VisualShowcase';
import Testimonials from './components/Testimonials';
import TravelDashboard from './components/TravelDashboard';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <AITravelPlanner />
        <ExploreAmritsar />
        <FamousFood />
        <AIFeatures />

        <VisualShowcase />
        <TravelDashboard />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
