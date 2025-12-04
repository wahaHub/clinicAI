import React from 'react';
import { PhoneOff, FileWarning, Wallet, CalendarX, HelpCircle, Users } from 'lucide-react';

const problems = [
  {
    icon: PhoneOff,
    title: "Phones always ringing",
    desc: "Our AI picks up common questions before they hit your front desk: hours, directions, insurance, prep instructions."
  },
  {
    icon: FileWarning,
    title: "Insurance & eligibility chaos",
    desc: "Collects insurance details upfront and reminds your staff who needs eligibility checks before the visit."
  },
  {
    icon: Wallet,
    title: "Patients not paying balances",
    desc: "Sends gentle, patient-friendly reminders with clear explanations and payment options."
  },
  {
    icon: CalendarX,
    title: "Too many reschedules",
    desc: "Two-way reminders let patients confirm, reschedule, or cancel — you see a clean dashboard every morning."
  },
  {
    icon: HelpCircle,
    title: "“Why is my bill like this?”",
    desc: "Explains deductibles, co-pays, and line items in plain language before patients get angry on the phone."
  },
  {
    icon: Users,
    title: "Front desk wearing 4 hats",
    desc: "Takes repetitive digital work off their plate so they can focus on in-person patients and complex cases."
  }
];

const ProblemGrid: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white" id="how-it-works">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            We solve the problems that <span className="text-blue-600">slow you down</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Your front desk is overwhelmed. We take the repetitive tasks off their plate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problems.map((item, index) => (
            <div key={index} className="bg-slate-50 p-8 rounded-2xl hover:bg-blue-50 transition-colors group border border-slate-100 hover:border-blue-100">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemGrid;