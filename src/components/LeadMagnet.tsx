import React from 'react';
import { FileSearch, TrendingDown, ClipboardCheck } from 'lucide-react';
import { Button } from './Button';

interface LeadMagnetProps {
  onOpenModal: () => void;
}

export function LeadMagnet({ onOpenModal }: LeadMagnetProps) {
  const benefits = [
    {
      icon: FileSearch,
      title: 'Workflow Analysis',
      description: 'Deep dive into your current operations',
    },
    {
      icon: TrendingDown,
      title: 'Bottleneck Identification',
      description: 'Pinpoint what is slowing your team down',
    },
    {
      icon: ClipboardCheck,
      title: 'Actionable Recommendations',
      description: 'Clear roadmap for automation opportunities',
    },
  ];

  return (
    <section className="py-20 bg-navy-700">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-ivory-500 mb-6">
          Get Your Free Automation Audit
        </h2>
        <p className="text-xl text-ivory-400 mb-12 max-w-3xl mx-auto">
          Discover exactly where AI automation can transform your operations.
          No commitment required.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-navy-800 border-2 border-ivory-500/30 rounded-xl p-6 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-ivory-500/10 p-3 rounded-lg">
                    <Icon className="text-ivory-400" size={28} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-ivory-500 mb-2">{benefit.title}</h3>
                <p className="text-ivory-400 text-sm">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        <Button onClick={onOpenModal} className="text-xl px-12 py-5 mb-6">
          Request Your Audit Now
        </Button>

        <p className="text-ivory-400 text-sm max-w-2xl mx-auto">
          Even if we never work together, you will walk away with valuable insights
          about your operations. No pressure, no sales pitch.
        </p>
      </div>
    </section>
  );
}
