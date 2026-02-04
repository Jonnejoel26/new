import React from 'react';
import { Button } from './Button';

interface HeroProps {
  onOpenModal: () => void;
}

export function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 pt-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-ivory-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-navy-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-ivory-500 mb-6 leading-tight">
          Your Team Is Drowning in
          <br />
          <span className="text-ivory-300">Repetitive Work</span>
        </h1>

        <p className="text-xl sm:text-2xl text-ivory-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          We systematically identify operational bottlenecks and design AI automation
          solutions that free your team to focus on what actually grows your business.
        </p>

        <Button onClick={onOpenModal} className="text-xl px-12 py-5">
          Get Your Free Automation Audit
        </Button>

        <p className="text-ivory-500/60 mt-6 text-sm">
          No pressure. No sales pitch. Just clarity.
        </p>
      </div>
    </section>
  );
}
