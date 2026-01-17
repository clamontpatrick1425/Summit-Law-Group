import React from 'react';
import { X, Shield, History, Target } from 'lucide-react';
import { PRACTICE_AREAS } from '../constants';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
        {/* Header */}
        <div className="sticky top-0 bg-primary text-white p-6 flex justify-between items-center z-10">
          <h2 className="text-3xl font-serif font-bold">About Summit Law Group</h2>
          <button 
            onClick={onClose}
            className="text-gray-300 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="p-8 md:p-12 space-y-12">
          
          {/* Introduction */}
          <section>
            <p className="text-xl text-gray-600 leading-relaxed font-light border-l-4 border-accent pl-6">
              For over two decades, Summit Law Group has stood as a pillar of legal excellence, 
              providing unwavering advocacy for individuals and businesses facing their most 
              challenging legal disputes.
            </p>
          </section>

          {/* Mission Statement */}
          <section className="grid md:grid-cols-2 gap-8 items-center bg-gray-50 p-8 rounded-xl">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-accent" />
                <h3 className="text-2xl font-serif font-bold text-primary">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To provide aggressive, ethical, and compassionate representation that empowers our clients 
                to reclaim their lives and protect their future. We believe that justice should be accessible, 
                transparent, and relentlessly pursued.
              </p>
            </div>
            <div>
               <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-accent" />
                <h3 className="text-2xl font-serif font-bold text-primary">Our Promise</h3>
              </div>
               <p className="text-gray-700 leading-relaxed">
                We promise to treat every case with the urgency and attention to detail it deserves. 
                When you hire Summit Law Group, you don't just get an attorney; you get a dedicated team 
                committed to achieving the best possible outcome for you.
              </p>
            </div>
          </section>

          {/* History */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <History className="w-8 h-8 text-accent" />
              <h3 className="text-2xl font-serif font-bold text-primary">Our History</h3>
            </div>
            <div className="prose text-gray-600 max-w-none">
              <p className="mb-4">
                Founded in 2003 by Senior Partner Eleanor Sterling, Summit Law Group began as a boutique firm 
                specializing in corporate litigation. Eleanor saw a need for high-stakes legal representation 
                that maintained a personal, client-focused touch often lost in larger firms.
              </p>
              <p className="mb-4">
                In 2008, James Thoroughgood joined as Managing Partner, expanding the firm's practice to include 
                Criminal Defense and Personal Injury. His background as a former prosecutor brought a unique 
                strategic advantage to the firm's trial capabilities.
              </p>
              <p>
                Today, Summit Law Group has grown into a multi-practice powerhouse, serving the entire tri-state 
                area with a team of distinguished attorneys who have been recognized by Super Lawyers, 
                The National Trial Lawyers, and the American Bar Association.
              </p>
            </div>
          </section>

          {/* Practice Areas Summary */}
          <section>
             <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center">Our Areas of Practice</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {PRACTICE_AREAS.map((area) => (
                  <div key={area.id} className="flex items-center gap-3 p-4 border border-gray-100 rounded-lg hover:shadow-md transition-shadow bg-white">
                    <div className="scale-75 transform origin-left">
                      {area.icon}
                    </div>
                    <span className="font-bold text-primary text-sm">{area.title}</span>
                  </div>
                ))}
             </div>
          </section>
        </div>

        <div className="bg-gray-50 p-8 border-t border-gray-200 text-center">
           <h4 className="font-bold text-primary text-lg mb-2">Ready to discuss your case?</h4>
           <button 
             onClick={onClose}
             onClickCapture={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
             className="text-accent font-bold hover:text-yellow-600 transition-colors uppercase tracking-wide text-sm"
           >
             Schedule your free consultation today &rarr;
           </button>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;