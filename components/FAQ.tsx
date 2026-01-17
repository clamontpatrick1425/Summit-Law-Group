
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDown, ChevronUp } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Common Questions</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary">Frequently Asked Questions</h3>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div key={faq.id} className="border-b border-gray-200 last:border-0">
                <button
                  className="w-full flex justify-between items-center py-6 text-left focus:outline-none group"
                  onClick={() => toggle(index)}
                >
                  <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-accent' : 'text-primary'}`}>
                    {faq.question}
                  </span>
                  <span className="ml-6 flex-shrink-0 text-accent">
                    {openIndex === index ? <ChevronUp /> : <ChevronDown />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default FAQ;
