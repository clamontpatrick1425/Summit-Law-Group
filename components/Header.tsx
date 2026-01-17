
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock, ChevronDown, Search, HelpCircle, ArrowRight, Sun, Moon } from 'lucide-react';
import { NAV_LINKS, PRACTICE_AREAS, FAQS, ATTORNEYS } from '../constants';
import AboutModal from './AboutModal';
import AttorneyModal from './AttorneyModal';
import ConsultationModal from './ConsultationModal';
import ResourcesModal from './ResourcesModal';
import { Attorney } from '../types';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [faqSearch, setFaqSearch] = useState('');
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);
  const [selectedAttorney, setSelectedAttorney] = useState<Attorney | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const checkHours = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      
      if (day >= 1 && day <= 5 && hour >= 8 && hour < 18) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(false);
      }
    };
    
    checkHours();
    const interval = setInterval(checkHours, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (e: React.MouseEvent, name: string, href: string) => {
    if (name === 'About Us') {
      e.preventDefault();
      setIsAboutOpen(true);
      setIsMenuOpen(false);
    } else if (name === 'Resources') {
      e.preventDefault();
      setIsResourcesOpen(true);
      setIsMenuOpen(false);
    } else if (name === 'Contact') {
      e.preventDefault();
      setIsContactOpen(true);
      setIsMenuOpen(false);
    } else if (href.startsWith('#')) {
      // Browsers handle smooth scrolling via HTML class scroll-smooth
      // We just need to close the mobile menu
      setIsMenuOpen(false);
    }
  };

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(faqSearch.toLowerCase()) || 
    faq.answer.toLowerCase().includes(faqSearch.toLowerCase())
  );

  const handleAttorneyClick = (attorney: Attorney) => {
    setSelectedAttorney(attorney);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-primary text-white shadow-lg dark:bg-slate-950 dark:border-b dark:border-slate-800">
        <div className="bg-slate-900 text-[10px] md:text-xs py-2 px-4 border-b border-slate-800 dark:bg-black">
           <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-4">
                  {isOpenNow ? (
                    <span className="flex items-center text-green-400 font-bold tracking-wide">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                      OPEN NOW
                    </span>
                  ) : (
                    <span className="flex items-center text-gray-400 font-medium tracking-wide">
                      <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                      OFFICE CLOSED
                    </span>
                  )}
                  <span className="hidden sm:flex items-center text-gray-400">
                      <Clock className="w-3 h-3 mr-1" /> Mon-Fri: 8am - 6pm
                  </span>
              </div>
              <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 hidden sm:inline">Legal Emergency?</span>
                    <span className="text-accent font-bold">24/7 Answering Svc</span>
                  </div>
                  <button 
                    onClick={toggleTheme}
                    className="p-1 rounded-full hover:bg-slate-800 transition-colors md:hidden"
                    aria-label="Toggle Dark Mode"
                  >
                    {isDarkMode ? <Sun className="w-3 h-3 text-accent" /> : <Moon className="w-3 h-3 text-gray-300" />}
                  </button>
              </div>
           </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
               <span className="font-serif text-2xl font-bold tracking-wide">SUMMIT</span>
               <span className="ml-2 text-accent font-serif text-2xl font-light">LAW GROUP</span>
            </div>

            <nav className="hidden md:flex space-x-8 items-center">
              {NAV_LINKS.map((link) => {
                if ((link as any).hasDropdown) {
                  return (
                    <div key={link.name} className="relative group h-20 flex items-center">
                      <a
                        href={link.href}
                        className="text-gray-300 group-hover:text-accent transition-colors text-sm font-medium tracking-wide uppercase flex items-center"
                        onClick={(e) => handleNavClick(e, link.name, link.href)}
                      >
                        {link.name}
                        <ChevronDown className="ml-1 w-4 h-4" />
                      </a>
                      
                      <div className="absolute top-full left-0 bg-white dark:bg-slate-900 shadow-2xl rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 w-auto min-w-[18rem] z-50">
                        <div className="h-1 w-full bg-accent"></div>
                        
                        {link.name === 'Practice Areas' && (
                          <div className="py-2 w-72">
                              {PRACTICE_AREAS.map((area) => (
                              <a
                                  key={area.id}
                                  href="#contact"
                                  className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-accent transition-colors text-sm font-medium border-b border-gray-100 dark:border-slate-800 last:border-0"
                              >
                                  {area.title}
                              </a>
                              ))}
                          </div>
                        )}

                        {link.name === 'Attorneys' && (
                          <div className="p-4 w-[400px] grid gap-4">
                              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 px-2">Our Team</h3>
                              {ATTORNEYS.map((attorney) => (
                                <div 
                                  key={attorney.id} 
                                  onClick={() => handleAttorneyClick(attorney)}
                                  className="flex items-center gap-4 p-2 rounded hover:bg-gray-50 dark:hover:bg-slate-800 cursor-pointer group/attorney transition-colors"
                                >
                                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-gray-200 dark:border-slate-700 group-hover/attorney:border-accent">
                                    <img src={attorney.imageUrl} alt={attorney.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                    <p className="text-primary dark:text-gray-100 font-bold font-serif group-hover/attorney:text-accent transition-colors">{attorney.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">{attorney.title}</p>
                                  </div>
                                  <ArrowRight className="w-4 h-4 ml-auto text-gray-300 group-hover/attorney:text-accent opacity-0 group-hover/attorney:opacity-100 transition-all" />
                                </div>
                              ))}
                              <div className="mt-2 border-t border-gray-100 dark:border-slate-800 pt-3 text-center">
                                <a href="#attorneys" className="text-xs font-bold text-primary dark:text-gray-200 hover:text-accent uppercase tracking-wide">View All Attorneys</a>
                              </div>
                          </div>
                        )}

                        {link.name === 'FAQ' && (
                          <div className="p-4 w-[450px]">
                             <div className="relative mb-4">
                               <input 
                                 type="text" 
                                 placeholder="Search questions..." 
                                 value={faqSearch}
                                 onChange={(e) => setFaqSearch(e.target.value)}
                                 className="w-full pl-9 pr-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-sm text-sm text-gray-800 focus:outline-none focus:border-accent"
                               />
                               <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                             </div>
                             <div className="max-h-[60vh] overflow-y-auto scrollbar-hide">
                               {filteredFaqs.length > 0 ? (
                                 filteredFaqs.map(faq => (
                                   <div key={faq.id} className="border-b border-gray-100 dark:border-slate-800 last:border-0">
                                       <button
                                          onClick={(e) => {
                                              e.preventDefault();
                                              setActiveFaqId(activeFaqId === faq.id ? null : faq.id);
                                          }}
                                          className="w-full flex justify-between items-start text-left py-3 px-2 hover:bg-gray-50 dark:hover:bg-slate-800 rounded transition-colors group/item"
                                       >
                                          <div className="flex items-start pr-4">
                                              <HelpCircle className={`w-4 h-4 mt-0.5 mr-3 shrink-0 transition-colors ${activeFaqId === faq.id ? 'text-accent' : 'text-gray-300 group-hover/item:text-accent'}`} />
                                              <span className={`text-sm font-medium leading-tight transition-colors ${activeFaqId === faq.id ? 'text-primary dark:text-white font-bold' : 'text-gray-700 dark:text-gray-300'}`}>
                                                  {faq.question}
                                              </span>
                                          </div>
                                          <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${activeFaqId === faq.id ? 'rotate-180' : ''}`} />
                                       </button>
                                       
                                       <div 
                                          className={`overflow-hidden transition-all duration-300 ease-in-out px-9 ${
                                            activeFaqId === faq.id ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'
                                          }`}
                                       >
                                          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                                              {faq.answer}
                                          </p>
                                       </div>
                                   </div>
                                 ))
                               ) : (
                                 <p className="text-xs text-gray-500 text-center py-4">No matching questions found.</p>
                               )}
                             </div>
                             <div className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-800 text-center">
                                <a href="#faq" className="text-xs font-bold text-accent hover:underline uppercase tracking-wider">View All FAQs</a>
                             </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-300 hover:text-accent transition-colors text-sm font-medium tracking-wide uppercase"
                    onClick={(e) => handleNavClick(e, link.name, link.href)}
                  >
                    {link.name}
                  </a>
                );
              })}
              
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-800 transition-colors"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5 text-gray-300 hover:text-white" />}
              </button>

              <a
                href="tel:8005551515"
                className="bg-accent hover:bg-yellow-600 text-primary font-bold py-2 px-6 rounded-none transition-all transform hover:-translate-y-0.5 flex items-center"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call 800.555.1515
              </a>
            </nav>

            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-800 transition-colors"
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5 text-gray-300" />}
              </button>

              <button
                onClick={toggleMenu}
                className="text-gray-300 hover:text-white focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-primary border-t border-gray-800 max-h-[80vh] overflow-y-auto">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {NAV_LINKS.map((link) => {
                if ((link as any).hasDropdown) {
                  return (
                    <div key={link.name}>
                      <a
                        href={link.href}
                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 flex justify-between items-center"
                        onClick={(e) => handleNavClick(e, link.name, link.href)}
                      >
                        {link.name}
                        <ChevronDown className="w-4 h-4" />
                      </a>
                      <div className="pl-6 space-y-1 bg-slate-800/30 py-2">
                        {link.name === 'Practice Areas' && PRACTICE_AREAS.map((area) => (
                          <a
                            key={area.id}
                            href="#contact"
                            onClick={() => setIsMenuOpen(false)}
                            className="block px-3 py-2 text-sm font-medium text-gray-400 hover:text-accent"
                          >
                            {area.title}
                          </a>
                        ))}
                        {link.name === 'Attorneys' && ATTORNEYS.map((attorney) => (
                          <button
                            key={attorney.id}
                            onClick={() => handleAttorneyClick(attorney)}
                            className="block w-full text-left px-3 py-2 text-sm font-medium text-gray-400 hover:text-accent"
                          >
                            {attorney.name}
                          </button>
                        ))}
                        {link.name === 'FAQ' && (
                            <div className="pr-3">
                                <input 
                                  type="text" 
                                  placeholder="Search FAQs..." 
                                  className="w-full bg-slate-700 text-white text-sm p-2 rounded mb-2 border border-slate-600"
                                  value={faqSearch}
                                  onChange={(e) => setFaqSearch(e.target.value)}
                                />
                                {filteredFaqs.slice(0, 3).map(faq => (
                                    <a
                                      key={faq.id}
                                      href="#faq"
                                      onClick={() => setIsMenuOpen(false)}
                                      className="block px-3 py-2 text-sm font-medium text-gray-400 hover:text-accent truncate"
                                    >
                                      {faq.question}
                                    </a>
                                ))}
                                <a href="#faq" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-xs text-accent font-bold">View All...</a>
                            </div>
                        )}
                      </div>
                    </div>
                  );
                }
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.name, link.href)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href="tel:8005551515"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-center mt-4 bg-accent text-primary font-bold py-3 px-4 rounded-sm flex items-center justify-center"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call 800.555.1515
              </a>
              <div className="flex items-center justify-center mt-4 text-gray-400 pb-4">
                <Phone className="w-4 h-4 mr-2" />
                <span>(555) 123-4567</span>
              </div>
            </div>
          </div>
        )}
      </header>
      
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      <AttorneyModal 
        attorney={selectedAttorney} 
        isOpen={!!selectedAttorney} 
        onClose={() => setSelectedAttorney(null)} 
      />
      <ConsultationModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
      <ResourcesModal
        isOpen={isResourcesOpen}
        onClose={() => setIsResourcesOpen(false)}
      />
    </>
  );
};

export default Header;
