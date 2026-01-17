
import React, { useEffect, useState, useRef } from 'react';
import RevealOnScroll from './RevealOnScroll';

const StatCounter: React.FC<{ end: number; suffix: string; label: string }> = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = end / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, hasAnimated]);

  return (
    <div ref={ref} className="text-center p-6 border border-gray-100 hover:border-accent hover:shadow-lg transition-all duration-300 bg-white group">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:text-accent transition-colors font-serif">
        {count}{suffix}
      </div>
      <div className="h-1 w-12 bg-gray-200 mx-auto mb-4 group-hover:bg-primary transition-colors"></div>
      <p className="text-gray-600 font-medium uppercase tracking-wider text-sm">{label}</p>
    </div>
  );
};

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Why Choose Summit</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Unrivaled Experience</h3>
            <p className="max-w-2xl mx-auto text-gray-600 text-lg">
              Numbers speak louder than words. Our track record demonstrates our relentless commitment to securing justice for our clients.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCounter end={50} suffix="M+" label="Recovered for Clients" />
          <StatCounter end={98} suffix="%" label="Case Success Rate" />
          <StatCounter end={2500} suffix="+" label="Cases Handled" />
          <StatCounter end={20} suffix="+" label="Years of Service" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
