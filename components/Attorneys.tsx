
import React, { useState } from 'react';
import { ATTORNEYS } from '../constants';
import RevealOnScroll from './RevealOnScroll';
import AttorneyModal from './AttorneyModal';
import AttorneyPortrait from './AttorneyPortrait';
import { Attorney } from '../types';
import { Linkedin, Twitter, Facebook, Mail, ExternalLink } from 'lucide-react';

const Attorneys: React.FC = () => {
  const [selectedAttorney, setSelectedAttorney] = useState<Attorney | null>(null);

  const handleSocialClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailClick = (e: React.MouseEvent, email: string) => {
    e.stopPropagation();
    window.location.href = `mailto:${email}`;
  };

  return (
    <section id="attorneys" className="py-24 bg-background dark:bg-slate-900 transition-colors duration-300 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Leadership</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary dark:text-white">Meet The Attorneys</h3>
            </div>
            <div className="mt-6 md:mt-0">
               <p className="text-gray-500 dark:text-gray-400 text-sm italic border-l-2 border-accent pl-4">
                 "Our reputation is built on the results we achieve for our clients."
               </p>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {ATTORNEYS.map((attorney, index) => (
            <RevealOnScroll key={attorney.id} delay={index * 150}>
              <div 
                onClick={() => setSelectedAttorney(attorney)}
                className="bg-white dark:bg-slate-800 shadow-xl group h-full cursor-pointer hover:scale-[1.03] transition-all duration-500 ease-out relative overflow-hidden rounded-sm"
              >
                {/* Image Container with high-detail focus */}
                <div className="relative overflow-hidden aspect-[4/5]">
                  <AttorneyPortrait 
                    name={attorney.name}
                    staticUrl={attorney.imageUrl}
                  />
                  
                  {/* Gradient Overlay for name legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
                  
                  {/* Floating Action Bar - Social Icons - Smoother Fade In */}
                  <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out z-20">
                    {attorney.linkedin && (
                      <button 
                        onClick={(e) => handleSocialClick(e, attorney.linkedin!)}
                        className="bg-white/10 hover:bg-accent backdrop-blur-md p-3 rounded-full text-white transition-all shadow-lg hover:text-primary active:scale-95"
                        title={`${attorney.name} on LinkedIn`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </button>
                    )}
                    {attorney.twitter && (
                      <button 
                        onClick={(e) => handleSocialClick(e, attorney.twitter!)}
                        className="bg-white/10 hover:bg-accent backdrop-blur-md p-3 rounded-full text-white transition-all shadow-lg hover:text-primary active:scale-95"
                        title={`${attorney.name} on Twitter`}
                      >
                        <Twitter className="w-4 h-4" />
                      </button>
                    )}
                    {attorney.facebook && (
                      <button 
                        onClick={(e) => handleSocialClick(e, attorney.facebook!)}
                        className="bg-white/10 hover:bg-accent backdrop-blur-md p-3 rounded-full text-white transition-all shadow-lg hover:text-primary active:scale-95"
                        title={`${attorney.name} on Facebook`}
                      >
                        <Facebook className="w-4 h-4" />
                      </button>
                    )}
                    {attorney.email && (
                      <button 
                        onClick={(e) => handleEmailClick(e, attorney.email!)}
                        className="bg-white/10 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white transition-all shadow-lg active:scale-95"
                        title={`Email ${attorney.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-8 pt-20 pointer-events-none z-10">
                      <p className="text-accent font-bold text-xs tracking-[0.2em] uppercase mb-2 drop-shadow-md">{attorney.title}</p>
                      <h4 className="text-white font-serif text-3xl font-bold drop-shadow-lg mb-1">{attorney.name}</h4>
                      <p className="text-gray-300 text-xs font-medium uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        {attorney.focus}
                      </p>
                  </div>
                </div>

                <div className="p-10 border-t border-gray-100 dark:border-slate-700 relative z-10">
                  <p className="text-gray-600 dark:text-gray-400 mb-8 font-light text-sm leading-relaxed line-clamp-4 italic">
                    "{attorney.bio.split('.')[0]}."
                  </p>
                  <div className="flex justify-between items-center pt-6 border-t border-gray-50 dark:border-slate-700/50">
                    <button className="text-primary dark:text-accent font-bold uppercase text-[10px] tracking-[0.2em] group/btn transition-all flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="relative">
                        Full Credentials
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover/btn:w-full"></span>
                      </span>
                      <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                    </button>
                    <span className="text-gray-300 dark:text-gray-600 text-[10px] font-bold uppercase tracking-tighter hidden sm:inline">MO / KS Bar Certified</span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <AttorneyModal 
        attorney={selectedAttorney} 
        isOpen={!!selectedAttorney} 
        onClose={() => setSelectedAttorney(null)} 
      />
    </section>
  );
};

export default Attorneys;
