
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CaseResults from './components/CaseResults';
import WhyChooseUs from './components/WhyChooseUs';
import PracticeAreas from './components/PracticeAreas';
import Attorneys from './components/Attorneys';
import Testimonials from './components/Testimonials';
import Resources from './components/Resources';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import ChatWidget from './components/ChatWidget';
import MobileActionButtons from './components/MobileActionButtons';
import ConsultationModal from './components/ConsultationModal';

const App: React.FC = () => {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans pb-16 md:pb-0 bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <Header />
      <main className="flex-grow">
        <Hero />
        <CaseResults />
        <WhyChooseUs />
        <PracticeAreas />
        <Attorneys />
        <Testimonials />
        <Resources />
        <FAQ />
      </main>
      <Contact />
      
      {/* Floating Action Components */}
      <ChatWidget />
      
      {/* Mobile Sticky Bar */}
      <MobileActionButtons 
        onCall={() => window.location.href = 'tel:8005551515'}
        onChat={() => setIsConsultationOpen(true)}
      />

      {/* Global Modals */}
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </div>
  );
};

export default App;
