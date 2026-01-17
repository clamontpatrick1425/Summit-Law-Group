
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-primary text-white relative overflow-hidden scroll-mt-24">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Quote size={400} />
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Client Success</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold">What Our Clients Say</h3>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <RevealOnScroll key={t.id} delay={index * 150}>
              <div className="bg-slate-800/50 p-8 rounded-sm border border-slate-700 backdrop-blur-sm h-full hover:border-accent transition-colors duration-300">
                <div className="text-accent mb-6">
                  <Quote className="w-8 h-8 rotate-180" />
                </div>
                <p className="text-lg text-gray-300 italic mb-8 font-serif">"{t.quote}"</p>
                <div className="border-t border-slate-700/50 pt-6">
                  <p className="font-bold text-white text-lg">{t.author}</p>
                  <p className="text-accent text-sm">{t.caseType}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-12 text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-medium">
                Disclaimer: Past results do not guarantee future outcomes.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
