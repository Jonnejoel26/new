import React from 'react';
import { Phone, MessageSquare, FileText, UserCheck } from 'lucide-react';

export function PostSubmission() {
  const steps = [
    {
      icon: Phone,
      title: 'Introductory Call',
      description: 'Quick 15-minute conversation to understand your business and challenges',
    },
    {
      icon: MessageSquare,
      title: 'No-Pressure Consultation',
      description: 'In-depth discussion about your operations and potential improvements',
    },
    {
      icon: FileText,
      title: 'Clear Recommendations',
      description: 'Detailed report outlining automation opportunities and expected impact',
    },
    {
      icon: UserCheck,
      title: 'You Decide',
      description: 'Choose whether to move forward with implementation. No obligation.',
    },
  ];

  return (
    <section className="py-20 bg-navy-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-ivory-500 text-center mb-16">
          What Happens After You Submit?
        </h2>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="flex gap-6 items-start animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-ivory-500/10 rounded-full flex items-center justify-center border-2 border-ivory-500/30">
                    <Icon className="text-ivory-400" size={24} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-ivory-500 mb-2">{step.title}</h3>
                  <p className="text-ivory-400 leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute left-6 mt-12 w-0.5 h-16 bg-ivory-500/20"></div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-navy-700 border-2 border-ivory-500/30 rounded-xl p-8 text-center">
          <p className="text-ivory-400 text-lg leading-relaxed">
            We believe in providing value first. You will walk away with clear insights
            about your operations, regardless of whether we work together.
          </p>
        </div>
      </div>
    </section>
  );
}
