import React from 'react';
import { Check, X } from 'lucide-react';

export function QualificationGrid() {
  const forYou = [
    'Your team has established business operations',
    'You have repetitive tasks taking valuable time',
    'You want systematic clarity on what to automate',
    'You value data-driven decision making',
  ];

  const notForYou = [
    'You expect instant magic-button solutions',
    'You are running a hobby project',
    'You want someone to do all the work',
    'You are not ready to implement changes',
  ];

  return (
    <section className="py-20 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-ivory-500 text-center mb-16">
          Is This For You?
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-navy-700 border-2 border-ivory-500/30 rounded-xl p-8 animate-slide-up">
            <h3 className="text-2xl font-bold text-ivory-500 mb-6 flex items-center gap-3">
              <span className="bg-green-500/20 p-2 rounded-lg">
                <Check className="text-green-400" size={24} />
              </span>
              This is for you if:
            </h3>
            <ul className="space-y-4">
              {forYou.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-ivory-400">
                  <Check className="text-green-400 flex-shrink-0 mt-1" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-navy-700 border-2 border-ivory-500/30 rounded-xl p-8 animate-slide-up">
            <h3 className="text-2xl font-bold text-ivory-500 mb-6 flex items-center gap-3">
              <span className="bg-red-500/20 p-2 rounded-lg">
                <X className="text-red-400" size={24} />
              </span>
              This isn't for you if:
            </h3>
            <ul className="space-y-4">
              {notForYou.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-ivory-400">
                  <X className="text-red-400 flex-shrink-0 mt-1" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
