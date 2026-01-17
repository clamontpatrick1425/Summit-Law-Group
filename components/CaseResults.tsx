
import React from 'react';
import { CASE_RESULTS } from '../constants';
import RevealOnScroll from './RevealOnScroll';
import { Award } from 'lucide-react';

const CaseResults: React.FC = () => {
  return (
    <section className="bg-primary border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
                <Award className="w-8 h-8 text-accent" />
                <h3 className="text-white font-serif text-2xl font-bold">Recent Victories</h3>
            </div>
            <p className="text-gray-400 text-sm">Real results for real clients.*</p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CASE_RESULTS.map((result, index) => (
            <RevealOnScroll key={index} delay={index * 100}>
              <div className="bg-slate-800/50 p-6 border border-slate-700 rounded-sm hover:border-accent transition-colors group">
                <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-2">{result.type}</p>
                <p className="text-3xl font-bold text-white mb-1 group-hover:text-accent transition-colors">{result.amount}</p>
                <p className="text-sm text-gray-300">{result.label}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        
        <p className="text-[10px] text-gray-600 mt-6 text-center">
            *Past results do not guarantee future outcomes. Each case is unique and must be evaluated on its own merits.
        </p>
      </div>
    </section>
  );
};

export default CaseResults;
