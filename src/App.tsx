import React, { useEffect, useState } from 'react';
import { AuroraCanvas } from './components/AuroraCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { EngagementModelsSection } from './components/EngagementModelsSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ProcessAndAboutSection } from './components/ProcessAndAboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal, LegalDocType } from './components/LegalModal';

export const App: React.FC = () => {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#privacy') setLegalDoc('privacy');
      else if (window.location.hash === '#terms') setLegalDoc('terms');
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleCloseLegal = () => {
    setLegalDoc(null);
    if (window.location.hash === '#privacy' || window.location.hash === '#terms') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05060A] text-slate-100">
      {/* Interactive Aurora & Geometric Constellation Canvas */}
      <AuroraCanvas />

      {/* Subtle architectural dot-grid noise texture */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-0 opacity-60" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <EngagementModelsSection />
          <CaseStudiesSection />
          <ProcessAndAboutSection />
          <ContactSection />
        </main>
        <Footer onOpenLegal={setLegalDoc} />
      </div>

      <LegalModal docType={legalDoc} onClose={handleCloseLegal} />
    </div>
  );
};

export default App;
