import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for small clinics, not generic support</h2>
          <p className="text-slate-600">We don't try to be "AI for everything". We just want to be the best AI front desk for clinics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
          
          {/* General AI */}
          <div className="bg-slate-50 p-8 flex flex-col h-full border-b md:border-b-0 md:border-r border-slate-200">
            <h3 className="text-xl font-bold text-slate-500 mb-6">General AI Chatbot</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-500">
                <XCircle className="flex-shrink-0 text-red-400" size={20} />
                <span>Knows language, but not healthcare workflows</span>
              </li>
              <li className="flex gap-3 text-slate-500">
                <XCircle className="flex-shrink-0 text-red-400" size={20} />
                <span>Doesn't understand eligibility, collections, or policies</span>
              </li>
              <li className="flex gap-3 text-slate-500">
                <XCircle className="flex-shrink-0 text-red-400" size={20} />
                <span>No guardrails for compliance or tone</span>
              </li>
              <li className="flex gap-3 text-slate-500">
                <XCircle className="flex-shrink-0 text-red-400" size={20} />
                <span>Usually built for e-commerce, not medical offices</span>
              </li>
            </ul>
          </div>

          {/* Specialized AI */}
          <div className="bg-blue-50/50 p-8 flex flex-col h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Recommended
            </div>
            <h3 className="text-xl font-bold text-blue-800 mb-6">Our Healthcare Assistant</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-800 font-medium">
                <CheckCircle className="flex-shrink-0 text-green-500" size={20} />
                <span>Pre-built for front desk & billing scenarios</span>
              </li>
              <li className="flex gap-3 text-slate-800 font-medium">
                <CheckCircle className="flex-shrink-0 text-green-500" size={20} />
                <span>Workflows for calls, eligibility & collections</span>
              </li>
              <li className="flex gap-3 text-slate-800 font-medium">
                <CheckCircle className="flex-shrink-0 text-green-500" size={20} />
                <span>Patient-friendly tone with your rules & disclaimers</span>
              </li>
              <li className="flex gap-3 text-slate-800 font-medium">
                <CheckCircle className="flex-shrink-0 text-green-500" size={20} />
                <span>Designed for small clinics with no IT team</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;