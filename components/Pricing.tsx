import React, { useState } from 'react';
import { Check, ArrowRight, Calculator, User, Users, Building, ChevronDown, ChevronUp, Star } from 'lucide-react';

interface PricingProps {
  onNavigate: (page: 'home' | 'product' | 'how-it-works' | 'pricing') => void;
}

const Pricing: React.FC<PricingProps> = ({ onNavigate }) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            Simple pricing for small clinics & hospitals
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            No setup fees. No long-term contracts. Start small and upgrade only when you’re ready.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-6 mb-10 text-sm font-medium text-slate-700">
             <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><Check size={12} strokeWidth={3} /></div>
                Designed for 1–20 provider clinics
             </div>
             <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><Check size={12} strokeWidth={3} /></div>
                Cancel anytime
             </div>
             <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><Check size={12} strokeWidth={3} /></div>
                Email & chat support included
             </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5">
              Talk to sales
            </button>
            <a href="#plans" className="flex items-center justify-center px-8 py-3.5 text-blue-600 font-bold hover:bg-blue-50 rounded-full transition-colors">
              Compare plans <ArrowRight size={18} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Price Cards */}
      <section id="plans" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Starter Plan */}
            <div className="border border-slate-200 rounded-2xl p-8 flex flex-col hover:border-blue-200 transition-colors">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Starter</h3>
              <p className="text-sm text-slate-500 mb-6">For solo providers & very small clinics</p>
              <div className="text-4xl font-bold text-slate-900 mb-8">$299<span className="text-lg text-slate-400 font-normal">/mo</span></div>
              
              <ul className="space-y-4 mb-8 flex-1">
                <PlanFeature text="Up to 500 conversations / month" />
                <PlanFeature text="Web chat + basic phone workflow" />
                <PlanFeature text="FAQ answering & rescheduling" />
                <PlanFeature text="Email summaries & basic dashboard" />
              </ul>
              
              <button className="w-full py-3 border border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">
                Choose Starter
              </button>
            </div>

            {/* Clinic Plan */}
            <div className="border-2 border-blue-600 rounded-2xl p-8 flex flex-col relative shadow-xl transform md:-translate-y-4 bg-white">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Clinic</h3>
              <p className="text-sm text-slate-500 mb-6">For 2–5 provider family / specialty clinics</p>
              <div className="text-4xl font-bold text-slate-900 mb-8">$599<span className="text-lg text-slate-400 font-normal">/mo</span></div>
              
              <ul className="space-y-4 mb-8 flex-1">
                <PlanFeature text="Everything in Starter" />
                <PlanFeature text="Basic billing questions helper" />
                <PlanFeature text="Insurance info collection" />
                <PlanFeature text="Eligibility reminders" />
                <PlanFeature text="Patient-friendly payment reminders" />
                <PlanFeature text="Full AI receptionist dashboard" />
              </ul>
              
              <button className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">
                Choose Clinic
              </button>
            </div>

            {/* Plus Plan */}
            <div className="border border-slate-200 rounded-2xl p-8 flex flex-col hover:border-blue-200 transition-colors bg-slate-50">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Plus</h3>
              <p className="text-sm text-slate-500 mb-6">For multi-location / higher volume</p>
              <div className="text-4xl font-bold text-slate-900 mb-8">Custom</div>
              
              <ul className="space-y-4 mb-8 flex-1">
                <PlanFeature text="Everything in Clinic" />
                <PlanFeature text="High volume limits" />
                <PlanFeature text="Custom workflows & integrations" />
                <PlanFeature text="Priority support / dedicated manager" />
              </ul>
              
              <button className="w-full py-3 border border-slate-300 text-slate-700 font-bold rounded-xl hover:bg-white hover:border-slate-400 transition-colors">
                Talk to us
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Comparison Table */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Cheaper than hiring another staff member</h2>
            <p className="text-slate-600">Think of it as adding 0.5 of a front desk FTE — without the hiring headache.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-3 bg-slate-100 border-b border-slate-200 p-4 font-bold text-slate-700 text-sm md:text-base">
              <div className="col-span-1"></div>
              <div className="col-span-1">Extra Staff Member</div>
              <div className="col-span-1 text-blue-700">Our AI Assistant</div>
            </div>
            
            <ComparisonRow 
                label="Monthly Cost" 
                left="$3,000–$4,500 + Benefits" 
                right="From $299 / month" 
                highlight 
            />
            <ComparisonRow 
                label="Availability" 
                left="8 hours / weekday" 
                right="24/7, nights & weekends" 
            />
            <ComparisonRow 
                label="Setup Time" 
                left="Weeks of hiring + training" 
                right="1–2 weeks to go live" 
            />
            <ComparisonRow 
                label="Turnover Risk" 
                left="High (sick days, quitting)" 
                right="None" 
            />
            <ComparisonRow 
                label="Best At" 
                left="In-person & complex cases" 
                right="High-volume repetitive tasks" 
            />
          </div>
        </div>
      </section>

      {/* 4. ROI / Calculator UI */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl">
            <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl flex flex-col lg:flex-row gap-12 items-center">
                
                {/* Left: Fake Calculator UI */}
                <div className="w-full lg:w-1/2 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                     <div className="flex items-center gap-2 mb-6 text-blue-100 font-bold uppercase text-sm tracking-wide">
                        <Calculator size={18} /> ROI Estimator
                     </div>
                     <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-blue-200 mb-1 uppercase">Number of Providers</label>
                            <div className="bg-white/20 h-10 rounded-lg w-full flex items-center px-3 text-white font-mono">2</div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-blue-200 mb-1 uppercase">Monthly Patient Visits</label>
                            <div className="bg-white/20 h-10 rounded-lg w-full flex items-center px-3 text-white font-mono">800</div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-blue-200 mb-1 uppercase">Avg. Patient Responsibility</label>
                            <div className="bg-white/20 h-10 rounded-lg w-full flex items-center px-3 text-white font-mono">$80</div>
                        </div>
                     </div>
                     <div className="mt-6 pt-6 border-t border-white/20">
                         <div className="text-sm text-blue-100 mb-1">Potential Monthly Recovery</div>
                         <div className="text-3xl font-bold text-white">$1,600 - $3,200</div>
                     </div>
                </div>

                {/* Right: Text */}
                <div className="w-full lg:w-1/2">
                    <h2 className="text-3xl font-bold mb-4">What could this mean for your clinic?</h2>
                    <p className="text-blue-100 text-lg leading-relaxed mb-6">
                        Clinics like yours often recover thousands more per month in patient payments simply by sending consistent, friendly reminders and explaining bills clearly.
                    </p>
                    <p className="text-blue-100 text-lg leading-relaxed">
                        If our assistant helps you collect even <span className="font-bold text-white">$10–$20 more per patient</span> and saves your staff <span className="font-bold text-white">20–30 hours</span> of phone time, the subscription pays for itself many times over.
                    </p>
                </div>

            </div>
        </div>
      </section>

      {/* 5. Personas / Which plan is right */}
      <section className="py-20 px-6 bg-slate-50">
         <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Which plan is right for you?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <PersonaCard 
                    icon={User}
                    title="Solo Provider / Tiny Clinic"
                    desc="Mostly needs help blocking calls, answering FAQs, and rescheduling appointments."
                    rec="Starter Plan"
                />
                <PersonaCard 
                    icon={Users}
                    title="2–5 Provider Family Clinic"
                    desc="Wants to reduce front desk load, answer billing questions, and send payment reminders."
                    rec="Clinic Plan"
                    highlight
                />
                <PersonaCard 
                    icon={Building}
                    title="Multi-location / High Volume"
                    desc="Needs custom workflows, deep EHR integrations, and higher conversation volume."
                    rec="Plus Plan"
                />
            </div>
         </div>
      </section>

      {/* 6. FAQ */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-3xl">
           <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Pricing & billing questions</h2>
           <div className="space-y-4">
              <PricingFAQ 
                question="Do we need to sign a long-term contract?" 
                answer="No. We offer monthly plans. You can cancel anytime with 30 days’ notice."
                isOpen={openFAQ === 0}
                onClick={() => toggleFAQ(0)}
              />
              <PricingFAQ 
                question="Are there any setup or onboarding fees?" 
                answer="For Starter and Clinic plans, there are typically no setup fees. For Plus plans with complex custom integrations, there may be a one-time implementation fee based on scope."
                isOpen={openFAQ === 1}
                onClick={() => toggleFAQ(1)}
              />
              <PricingFAQ 
                question="What happens if we go over our conversation limits?" 
                answer="We’ll notify you when you're close. We charge a simple overage rate per conversation, so there are never any surprise bills that shut down your service."
                isOpen={openFAQ === 2}
                onClick={() => toggleFAQ(2)}
              />
              <PricingFAQ 
                question="Do you offer discounts for non-profits?" 
                answer="Yes, we support community clinics and non-profits. Please contact our sales team to discuss special pricing."
                isOpen={openFAQ === 3}
                onClick={() => toggleFAQ(3)}
              />
              <PricingFAQ 
                question="Can we upgrade or downgrade later?" 
                answer="Yes. You can upgrade to add billing features or downgrade if your volume changes at any time."
                isOpen={openFAQ === 4}
                onClick={() => toggleFAQ(4)}
              />
           </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="py-24 px-6 bg-slate-900 text-white text-center">
        <div className="container mx-auto max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Not sure which plan to choose?</h2>
            <p className="text-lg text-slate-400 mb-8">
                Tell us a bit about your clinic and we’ll recommend a plan in a short call.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-900/50">
                Get a pricing recommendation
            </button>
        </div>
      </section>
    </div>
  );
};

// Sub-components

const PlanFeature: React.FC<{text: string}> = ({text}) => (
    <li className="flex gap-3 items-start text-slate-700 text-sm">
        <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
            <Check size={12} strokeWidth={3} />
        </div>
        <span>{text}</span>
    </li>
);

const ComparisonRow: React.FC<{label: string, left: string, right: string, highlight?: boolean}> = ({label, left, right, highlight}) => (
    <div className="grid grid-cols-3 p-4 border-b border-slate-100 last:border-0 text-sm md:text-base">
        <div className="col-span-1 font-semibold text-slate-900">{label}</div>
        <div className="col-span-1 text-slate-500">{left}</div>
        <div className={`col-span-1 font-bold ${highlight ? 'text-blue-600' : 'text-slate-800'}`}>{right}</div>
    </div>
);

const PersonaCard: React.FC<{icon: any, title: string, desc: string, rec: string, highlight?: boolean}> = ({icon: Icon, title, desc, rec, highlight}) => (
    <div className={`p-6 rounded-2xl border flex flex-col items-center text-center transition-all ${highlight ? 'bg-white border-blue-200 shadow-lg ring-1 ring-blue-100' : 'bg-white border-slate-200'}`}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${highlight ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
            <Icon size={24} />
        </div>
        <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6 flex-1">{desc}</p>
        <div className={`text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full ${highlight ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
            Try {rec}
        </div>
    </div>
);

const PricingFAQ: React.FC<{question: string, answer: string, isOpen: boolean, onClick: () => void}> = ({question, answer, isOpen, onClick}) => (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
        <button className="w-full flex justify-between items-center p-4 bg-white hover:bg-slate-50 transition-colors text-left" onClick={onClick}>
            <span className="font-bold text-slate-800 pr-4">{question}</span>
            {isOpen ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
        </button>
        {isOpen && (
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                {answer}
            </div>
        )}
    </div>
);

export default Pricing;