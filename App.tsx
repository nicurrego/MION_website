
import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ConceptSection from './components/ConceptSection';
import PhilosophySection from './components/PhilosophySection';
import SanctuarySection from './components/SanctuarySection';
import IntelligenceSection from './components/IntelligenceSection';
import ExperienceSection from './components/ExperienceSection';
import VisionSection from './components/VisionSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-stone-50 text-slate-800 antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <ConceptSection />
        <PhilosophySection />
        <SanctuarySection />
        <IntelligenceSection />
        <ExperienceSection />
        <VisionSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;