import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Calculator } from './components/Calculator';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function AppContent() {
  const [selectedServiceId, setSelectedServiceId] = useState("web");

  const handleOpenCalculatorWithService = (serviceId = "web") => {
    setSelectedServiceId(serviceId);
    const calcElem = document.getElementById('calculator');
    if (calcElem) {
      calcElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-[#00F2FE] selection:text-black">
      {/* Navigation Header */}
      <Navbar onOpenCalculator={() => handleOpenCalculatorWithService("web")} />

      {/* Main Sections */}
      <main>
        <Hero onOpenCalculator={() => handleOpenCalculatorWithService("web")} />
        <Services onSelectService={(serviceId) => handleOpenCalculatorWithService(serviceId)} />
        <Calculator selectedServiceId={selectedServiceId} />
        <Portfolio />
        <Process />
        <TechStack />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
