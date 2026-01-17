
import React, { useState } from 'react';
import { PRACTICE_AREAS, ATTORNEYS } from '../constants';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import AttorneyPortrait from './AttorneyPortrait';
import DetailedCaseReviewModal from './DetailedCaseReviewModal';
import { PracticeArea } from '../types';

const PracticeAreas: React.FC = () => {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);

  const handleReviewRequest = (area: PracticeArea) => {
    setSelectedArea(area);
    setIsReviewModalOpen(true);
  };

  return (
    <section id="practice-areas" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-white mb-6">Practice Focus</h3>
            <div className="h-1 w-24 bg-accent mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 text-lg font-light">
              High-stakes representation led by industry-recognized experts.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRACTICE_AREAS.map((area, index) => {
            const leadAttorney = area.leadAttorneyId ? ATTORNEYS.find(a => a.id === area.leadAttorneyId) : null;
            
            return (
              <RevealOnScroll key={area.id} delay={index * 100}>
                <div 
                  className="group relative bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm overflow-hidden flex flex-col h-full"
                >
                  {/* Premium Accent Bar */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gray-100 dark:bg-slate-700">
                    <div className="h-full bg-accent w-0 group-hover:w-full transition-all duration-700 ease-in-out"></div>
                  </div>
                  
                  {/* Lead Attorney Badge - Floating Corner */}
                  {leadAttorney && (
                    <div className="absolute top-4 right-4 z-20 flex flex-col items-end">
                       <div className="w-20 h-20 rounded-sm overflow-hidden border-2 border-white dark:border-slate-800 shadow-xl transform group-hover:-translate-y-1 group-hover:scale-105 transition-all duration-500">
                          <AttorneyPortrait 
                            name={leadAttorney.name} 
                            staticUrl={leadAttorney.imageUrl} 
                            className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                          />
                       </div>
                       <div className="mt-2 bg-primary text-accent text-[9px] font-bold uppercase tracking-widest px-2 py-1 shadow-md">
                         Expert Lead
                       </div>
                    </div>
                  )}

                  <div className="p-8 pt-10 flex-grow">
                    <div className="mb-6 bg-gray-50 dark:bg-slate-700/50 w-14 h-14 rounded-sm flex items-center justify-center shadow-inner group-hover:bg-accent/10 transition-colors">
                      {area.icon}
                    </div>

                    <h4 className="text-2xl font-serif font-bold text-primary dark:text-white mb-4 group-hover:text-accent transition-colors">
                      {area.title}
                    </h4>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed text-sm font-light">
                      {area.description}
                    </p>

                    {leadAttorney && (
                      <div className="mb-8 p-4 bg-gray-50 dark:bg-slate-700/30 rounded-sm border-l-2 border-accent">
                        <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-bold tracking-widest mb-1">Supervising Attorney</p>
                        <p className="text-primary dark:text-gray-200 font-serif font-bold">{leadAttorney.name}</p>
                        <p className="text-[10px] text-accent font-medium mt-1 uppercase tracking-tight">{leadAttorney.title}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="px-8 py-6 bg-slate-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-700 mt-auto">
                    <button 
                      onClick={() => handleReviewRequest(area)}
                      className="inline-flex items-center text-primary dark:text-accent font-bold hover:text-accent dark:hover:text-white transition-colors uppercase text-xs tracking-widest group/link"
                    >
                      Detailed Case Review 
                      <ArrowRight className="ml-2 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      <DetailedCaseReviewModal 
        isOpen={isReviewModalOpen} 
        onClose={() => setIsReviewModalOpen(false)} 
        selectedArea={selectedArea}
      />
    </section>
  );
};

export default PracticeAreas;
