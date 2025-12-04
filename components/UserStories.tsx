import React from 'react';
import { ArrowRight, Phone, TrendingDown, TrendingUp, DollarSign, Calendar, MessageSquare, Check, X, Clock, Shield, FileText } from 'lucide-react';

interface UserStoriesProps {
  onNavigate: (page: 'home' | 'product' | 'how-it-works' | 'pricing' | 'stories') => void;
}

const UserStories: React.FC<UserStoriesProps> = ({ onNavigate }) => {
  const scrollToStory = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            See how real clinics use our AI assistant
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Stories from small clinics and hospitals who reduced calls, improved collections, and freed up their front desk.
          </p>

          {/* Visual Filter Tags */}
          <div className="flex flex-wrap justify-center gap-3">
             <button onClick={() => scrollToStory('story-family')} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-600 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors">
                Phones & Front Desk
             </button>
             <button onClick={() => scrollToStory('story-dental')} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-600 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors">
                Billing & Collections
             </button>
             <button onClick={() => scrollToStory('story-specialty')} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-600 shadow-sm hover:border-blue-300 hover:text-blue-600 transition-colors">
                Scheduling & No-shows
             </button>
          </div>
        </div>
      </section>

      {/* 2. Stories Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-5xl space-y-24">
            
            {/* Story 1: Family Clinic */}
            <div id="story-family" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="lg:col-span-4">
                    <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider mb-4">
                        Family Medicine • Ohio
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">"Quiet mornings again"</h3>
                    <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                        A 2-provider clinic serving ~900 patients/mo with one full-time front desk staff.
                    </p>
                    
                    <div className="space-y-3">
                        <MetricBadge icon={Phone} text="↓ 58% Simple Calls" color="green" />
                        <MetricBadge icon={Clock} text="15-20 Hrs Saved/Wk" color="blue" />
                    </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 gap-6">
                    {/* Before */}
                    <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                            <X className="text-red-400" size={18} /> The Challenge
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed">
                            Phones rang non-stop from 8–11 a.m. Patients asked the same questions over and over: hours, directions, "Do you take my insurance?", or "Why is my bill so high?". The front desk was constantly choosing between answering the phone and helping the patient standing in front of them.
                        </p>
                    </div>

                    {/* What We Implemented */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                         <h4 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide text-slate-400">What we implemented</h4>
                         <div className="flex flex-wrap gap-2">
                            <FeatureTag text="AI Phone Overflow" />
                            <FeatureTag text="Web Chat FAQ" />
                            <FeatureTag text="Basic Billing Explanations" />
                            <FeatureTag text="One-click Human Handoff" />
                         </div>
                    </div>

                    {/* After */}
                    <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100 relative">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                            <Check className="text-green-500" size={18} /> The Results
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed mb-4">
                            <strong>58% of simple calls</strong> (FAQ + rescheduling + basic billing questions) were handled by the AI assistant. Morning peak time felt noticeably calmer. The clinic kept their existing phone system and EHR—no big IT project.
                        </p>
                        <div className="text-slate-500 text-xs italic border-l-2 border-slate-300 pl-3">
                            "It genuinely feels like we added half a front desk person. My staff is less stressed, and patients are getting answers faster." — Clinic Owner
                        </div>
                    </div>
                </div>
            </div>

            {/* Story 2: Dental Clinic */}
            <div id="story-dental" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="lg:col-span-4">
                     <div className="inline-block bg-teal-100 text-teal-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider mb-4">
                        Dental • Germany
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Getting paid 32% faster</h3>
                    <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                        A 4-chair dental clinic seeing private & insured patients with complex bills.
                    </p>
                    
                    <div className="space-y-3">
                        <MetricBadge icon={DollarSign} text="↑ 32% Faster Payments" color="green" />
                        <MetricBadge icon={MessageSquare} text="↓ 10 Hrs/Mo Billing Qs" color="blue" />
                    </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 gap-6">
                    {/* Before */}
                    <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                            <X className="text-red-400" size={18} /> The Challenge
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed">
                            Patients frequently called after receiving a bill, asking "Why am I paying so much?" or "Didn't insurance cover this?". Front desk staff spent hours explaining treatment codes. Many patients delayed payment simply because they were confused, and the owner didn't want to use aggressive debt collectors.
                        </p>
                    </div>

                    {/* What We Implemented */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                         <h4 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide text-slate-400">What we implemented</h4>
                         <div className="flex flex-wrap gap-2">
                            <FeatureTag text="Plain English Bill Explainer" />
                            <FeatureTag text="Friendly Payment Reminders" />
                            <FeatureTag text="Micro-collections (<€300)" />
                         </div>
                    </div>

                    {/* After */}
                    <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100 relative">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                            <Check className="text-green-500" size={18} /> The Results
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed mb-4">
                            Patient balances under €300 were <strong>paid 32% faster</strong> on average. There were fewer complaints about "hidden fees" because patients understood the breakdown. Front desk time spent on billing explanations dropped by ~10 hours/month.
                        </p>
                        <div className="text-slate-500 text-xs italic border-l-2 border-slate-300 pl-3">
                            "We didn’t want a harsh collections agency. This feels like a helpful guide that explains the bill, then gently nudges patients to take care of it."
                        </div>
                    </div>
                </div>
            </div>

            {/* Story 3: Specialty Clinic */}
            <div id="story-specialty" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="lg:col-span-4">
                     <div className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider mb-4">
                        Gastroenterology • California
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">27% Fewer Cancellations</h3>
                    <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                        A GI clinic with 3 specialists. Procedures require complex prep and insurance checks.
                    </p>
                    
                    <div className="space-y-3">
                        <MetricBadge icon={Calendar} text="↓ 27% Cancellations" color="green" />
                        <MetricBadge icon={Shield} text="Better Prep Compliance" color="blue" />
                    </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 gap-6">
                    {/* Before */}
                    <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                            <X className="text-red-400" size={18} /> The Challenge
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed">
                            Patients often arrived without proper prep or cancelled the day before when they realized the cost. Staff had to manually call to check insurance eligibility and remind patients about fasting instructions. No-shows wasted valuable procedure slots.
                        </p>
                    </div>

                    {/* What We Implemented */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                         <h4 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide text-slate-400">What we implemented</h4>
                         <div className="flex flex-wrap gap-2">
                            <FeatureTag text="Pre-visit Insurance Collection" />
                            <FeatureTag text="Prep Instructions + Q&A" />
                            <FeatureTag text="72h & 24h Reminders" />
                         </div>
                    </div>

                    {/* After */}
                    <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100 relative">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3">
                            <Check className="text-green-500" size={18} /> The Results
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed mb-4">
                            Last-minute cancellations and no-shows for procedures <strong>dropped by 27%</strong>. Staff reported fewer "surprise billing" conversations on the day of the visit as insurance questions were handled earlier.
                        </p>
                        <div className="text-slate-500 text-xs italic border-l-2 border-slate-300 pl-3">
                            "We finally feel ahead of the schedule instead of reacting to it. Patients show up better prepared."
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </section>

      {/* 3. Problem Map */}
      <section className="py-20 px-6 bg-slate-50">
          <div className="container mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Which story matches your clinic?</h2>
              
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div 
                    onClick={() => scrollToStory('story-family')}
                    className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                      <div className="p-6 border-b md:border-b-0 md:border-r border-slate-100 font-medium text-slate-700">
                          Phones never stop ringing
                      </div>
                      <div className="p-6 text-blue-600 font-bold flex items-center gap-2">
                          <ArrowRight size={18} /> Read the Family Clinic Story
                      </div>
                  </div>
                   <div 
                    onClick={() => scrollToStory('story-dental')}
                    className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer"
                   >
                      <div className="p-6 border-b md:border-b-0 md:border-r border-slate-100 font-medium text-slate-700">
                          Patients confused by bills
                      </div>
                      <div className="p-6 text-blue-600 font-bold flex items-center gap-2">
                          <ArrowRight size={18} /> Read the Dental Clinic Story
                      </div>
                  </div>
                   <div 
                    onClick={() => scrollToStory('story-specialty')}
                    className="grid grid-cols-1 md:grid-cols-2 hover:bg-slate-50 transition-colors cursor-pointer"
                   >
                      <div className="p-6 border-b md:border-b-0 md:border-r border-slate-100 font-medium text-slate-700">
                          Last-minute cancellations & no-shows
                      </div>
                      <div className="p-6 text-blue-600 font-bold flex items-center gap-2">
                          <ArrowRight size={18} /> Read the GI Clinic Story
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* 4. CTA */}
      <section className="py-24 px-6 bg-blue-600 text-white text-center">
          <div className="container mx-auto max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Want a story like this for your clinic?</h2>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2 mx-auto">
                  Get a tailored demo for our clinic type
              </button>
          </div>
      </section>
    </div>
  );
};

// Sub-components
const MetricBadge: React.FC<{icon: any, text: string, color: 'green' | 'blue'}> = ({icon: Icon, text, color}) => {
    const colors = {
        green: 'bg-green-100 text-green-700',
        blue: 'bg-blue-100 text-blue-700'
    }
    return (
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold ${colors[color]} mr-2`}>
            <Icon size={16} /> {text}
        </div>
    )
}

const FeatureTag: React.FC<{text: string}> = ({text}) => (
    <span className="px-3 py-1 bg-white border border-slate-200 rounded-md text-xs font-medium text-slate-600">
        {text}
    </span>
)

export default UserStories;