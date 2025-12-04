import React from 'react';
import { ArrowRight } from 'lucide-react';

const CostComparison: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white" id="pricing">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Cheaper than hiring another staff member</h2>
        
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="p-4 border-b-2 border-slate-100 w-1/3"></th>
                <th className="p-4 border-b-2 border-slate-100 w-1/3 text-lg font-bold text-slate-500">Extra Front Desk Staff</th>
                <th className="p-4 border-b-2 border-blue-600 w-1/3 text-lg font-bold text-blue-600 bg-blue-50/50 rounded-t-xl">Our AI Assistant</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <td className="p-4 border-b border-slate-100 font-semibold">Monthly Cost</td>
                <td className="p-4 border-b border-slate-100">$3,000 – $4,500+</td>
                <td className="p-4 border-b border-slate-100 bg-blue-50/30 font-bold text-blue-700">From $300 – $600 / mo</td>
              </tr>
              <tr>
                <td className="p-4 border-b border-slate-100 font-semibold">Availability</td>
                <td className="p-4 border-b border-slate-100">8 hours / weekday</td>
                <td className="p-4 border-b border-slate-100 bg-blue-50/30">24/7, evenings, weekends</td>
              </tr>
              <tr>
                <td className="p-4 border-b border-slate-100 font-semibold">Training & Turnover</td>
                <td className="p-4 border-b border-slate-100">Onboarding + re-hiring risk</td>
                <td className="p-4 border-b border-slate-100 bg-blue-50/30">No turnover, no absence</td>
              </tr>
              <tr>
                <td className="p-4 border-b border-slate-100 font-semibold">Best at</td>
                <td className="p-4 border-b border-slate-100">In-person & complex cases</td>
                <td className="p-4 border-b border-slate-100 bg-blue-50/30">High-volume repetitive Qs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-lg text-slate-600 mb-6 italic">
            Think of it as adding 0.5 of a front desk FTE — without the hiring headache.
        </p>

        <button className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors">
            See full pricing details <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default CostComparison;