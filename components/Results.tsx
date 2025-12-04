import React from 'react';
import { TrendingDown, TrendingUp, UserMinus } from 'lucide-react';
import { MetricCardProps } from '../types';

const Results: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-slate-900 text-white">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <MetricCard 
                label="Front-desk calls"
                value="↓ 40-60%"
                description="reduction in calls for simple questions like hours & location."
                trend="down"
            />
            <MetricCard 
                label="Patient Balances"
                value="↑ 20-40%"
                description="increase in timely collections with friendly automated reminders."
                trend="up"
            />
            <MetricCard 
                label="No-Shows"
                value="Drastic Drop"
                description="thanks to two-way conversational confirmations."
                trend="down"
            />
             <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-bold text-blue-400 mb-2">0</span>
                <span className="font-semibold text-slate-200">Extra staff needed</span>
                <p className="text-sm text-slate-400 mt-2">Scale your practice volume without scaling headcount.</p>
            </div>
        </div>

        {/* Right: Story */}
        <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">The <span className="text-blue-400">Before & After</span> Effect</h2>
            
            <div className="space-y-6">
                <div className="border-l-4 border-slate-600 pl-6">
                    <h4 className="text-slate-400 font-bold uppercase tracking-wide text-sm mb-2">Before</h4>
                    <p className="text-slate-300 italic">
                        "Front desk spent hours returning voicemails and explaining bills. Patients waited on hold and still felt confused. The phone was a source of stress."
                    </p>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-6">
                    <h4 className="text-blue-400 font-bold uppercase tracking-wide text-sm mb-2">After</h4>
                    <p className="text-lg text-white font-medium">
                        "Our AI handles the first layer — simple questions, rescheduling, basic billing explanations. Staff focus on in-person patients and complex situations. The phones are quieter, and your team is less burnt-out."
                    </p>
                </div>
            </div>

            <a href="#demo" className="inline-block text-blue-400 font-semibold hover:text-blue-300 hover:underline">
                See a 3-minute example →
            </a>
        </div>
      </div>
    </section>
  );
};

const MetricCard: React.FC<MetricCardProps> = ({ label, value, description, trend }) => (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-slate-400 font-medium">{label}</h3>
            {trend === 'down' ? <TrendingDown size={20} className="text-green-400" /> : <TrendingUp size={20} className="text-green-400" />}
        </div>
        <p className="text-3xl font-bold text-white mb-2">{value}</p>
        <p className="text-sm text-slate-400">{description}</p>
    </div>
);

export default Results;