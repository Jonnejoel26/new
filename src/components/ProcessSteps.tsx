import React from 'react';
import { Search, Target, Lightbulb, CheckCircle } from 'lucide-react';

export function ProcessSteps() {
  const steps = [
    {
      number: 1,
      icon: Search,
      title: 'Analyze',
      description: 'We review your current operational systems and workflows',
    },
    {
      number: 2,
      icon: Target,
      title: 'Identify',
      description: 'We pinpoint inefficiencies and automation opportunities',
    },
    {
      number: 3,
      icon: Lightbulb,
      title: 'Design',
      description: 'We architect practical AI automation solutions',
    },
    {
      number: 4,
      icon: CheckCircle,
      title: 'Decide',
      description: 'You choose if and how to implement our recommendations',
    },
  ];

  return (
    <section className="py-20 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-ivory-500 text-center mb-16">
          Our Methodology
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-navy-800 border-2 border-ivory-500/30 rounded-xl p-6 hover:border-ivory-500/50 transition-all duration-300">
                  <div className="flex items-center justify-center w-16 h-16 bg-ivory-500/10 rounded-full mb-4 mx-auto">
                    <span className="text-2xl font-bold text-ivory-500">{step.number}</span>
                  </div>
                  <div className="flex justify-center mb-4">
                    <Icon className="text-ivory-400" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-ivory-500 mb-3 text-center">
                    {step.title}
                  </h3>
                  <p className="text-ivory-400 text-center text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-ivory-500/30"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
