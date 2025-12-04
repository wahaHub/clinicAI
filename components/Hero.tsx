import React from 'react';
import { Phone, Shield, Calendar, FileText, UserCheck, CreditCard, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 to-white min-h-[90vh] flex items-center">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Copy & CTA */}
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
            Your AI front desk for <span className="text-blue-600">small clinics</span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
            Answer patient calls and messages, check insurance info, handle rescheduling & billing questions — without hiring more staff.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FeatureBullet icon={Phone} text="AI answers calls & messages" />
            <FeatureBullet icon={Shield} text="Insurance & eligibility info" />
            <FeatureBullet icon={CreditCard} text="Patient-friendly collections" />
            <FeatureBullet icon={Calendar} text="Rescheduling & follow-up" />
            <FeatureBullet icon={FileText} text="Clear bill explanations" />
            <FeatureBullet icon={UserCheck} text="One-click staff handoff" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 flex items-center justify-center gap-2">
              Try live demo <ArrowRight size={20} />
            </button>
            <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-3.5 rounded-full font-bold text-lg transition-all hover:shadow-md flex items-center justify-center">
              Get a 15-min walkthrough
            </button>
          </div>
          
          <p className="text-sm text-slate-400 font-medium">
            Built for small clinics and hospitals in North America & Europe.
          </p>
        </div>

        {/* Right: Product Preview Mockup */}
        <div className="relative">
          {/* Main Interface */}
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden relative z-10">
            {/* Mock Browser Header */}
            <div className="bg-slate-50 border-b border-slate-100 p-3 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            
            <div className="flex h-[400px]">
              {/* Sidebar */}
              <div className="w-16 bg-slate-50 border-r border-slate-100 flex flex-col items-center py-4 gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600"><ActivityIcon /></div>
                <div className="w-8 h-8 rounded-lg hover:bg-slate-200 cursor-pointer"></div>
                <div className="w-8 h-8 rounded-lg hover:bg-slate-200 cursor-pointer"></div>
              </div>
              
              {/* Main Chat Area */}
              <div className="flex-1 p-6 bg-slate-50/30 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800">Live Conversations</h3>
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">Active</span>
                </div>

                <div className="flex-1 space-y-4">
                  {/* Chat Bubbles */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0"></div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[80%]">
                      <p className="text-sm text-slate-700">Hi, I need to reschedule my appointment for next Tuesday.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 flex-row-reverse">
                     <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AI</div>
                    <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
                      <p className="text-sm text-white">I can help with that. I see you're booked with Dr. Smith at 2:00 PM. What time works best for you on Tuesday?</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0"></div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[80%]">
                      <p className="text-sm text-slate-700">Anytime after 4 PM please.</p>
                    </div>
                  </div>
                </div>

                {/* Dashboard Overlay Card */}
                <div className="absolute bottom-6 right-6 w-48 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-20 animate-fade-in-up">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-2">Today's Savings</p>
                  <div className="flex items-end gap-2">
                    <span className="text-2xl font-bold text-slate-800">4.5 hrs</span>
                    <span className="text-xs text-green-600 font-medium mb-1">Saved</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                    <div className="bg-blue-500 h-1.5 rounded-full w-[70%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-20 -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal-200 rounded-full blur-3xl opacity-20 -z-10"></div>
        </div>
      </div>
    </section>
  );
};

const FeatureBullet: React.FC<{ icon: React.ElementType, text: string }> = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-3">
    <div className="text-blue-600">
      <Icon size={20} />
    </div>
    <span className="text-slate-700 font-medium">{text}</span>
  </div>
);

const ActivityIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default Hero;