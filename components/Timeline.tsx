import React from 'react';
import { Search, Settings, Rocket, Layers } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "Quick discovery",
    time: "30-45 mins",
    desc: "We learn your clinic's basics: services, insurance, common questions, scheduling rules."
  },
  {
    icon: Settings,
    title: "Configure & Train",
    time: "Day 1-3",
    desc: "We plug in your FAQs, website, and forms. You review & approve key messages."
  },
  {
    icon: Rocket,
    title: "Start Messaging",
    time: "Week 1",
    desc: "Launch on web chat / SMS for simple questions and rescheduling first."
  },
  {
    icon: Layers,
    title: "Add Capabilities",
    time: "Week 2+",
    desc: "Layer on insurance info collection and patient-friendly reminders as a second step."
  }
];

const Timeline: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Go live in weeks, not months</h2>
          <p className="text-lg text-slate-600">No need to rip out your systems. Most clinics start without touching their EHR.</p>
        </div>

        <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {steps.map((step, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
                        <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm">
                            <step.icon size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{step.title}</h4>
                        <span className="text-xs font-bold uppercase tracking-wide text-blue-600 mb-3 block">{step.time}</span>
                        <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;