import React from 'react';
import { Phone, Check, Shield, FileText, CreditCard, Calendar, ArrowRight, Activity, Search, Bell, MessageSquare, Clock, User } from 'lucide-react';

interface WhatWeDoProps {
  onNavigate: (page: 'home' | 'product') => void;
}

const WhatWeDo: React.FC<WhatWeDoProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Section 1: Hero */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              What we do for your clinic
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              AI front desk & billing workflows built specifically for small clinics and hospitals.
            </p>
            <ul className="space-y-4 mb-8">
               <HeroBullet text="Answer & triage calls/messages 24/7" />
               <HeroBullet text="Help with insurance, billing & collections" />
               <HeroBullet text="Reduce no-shows and rescheduling chaos" />
            </ul>
          </div>
          <div className="relative">
             <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-4 relative z-10">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white"><Activity size={20} /></div>
                    <div>
                        <div className="font-bold text-slate-800">ClinicAI Agent</div>
                        <div className="text-xs text-green-600 font-bold uppercase">Active Now</div>
                    </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600">
                    "I've checked Blue Cross eligibility for Sarah. It's active with a $25 co-pay."
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400">
                    <span>Just now</span>
                    <span className="flex items-center gap-1"><Check size={12} /> Syncing to EHR...</span>
                </div>
             </div>
             {/* Decorative */}
             <div className="absolute top-10 -right-10 w-full h-full bg-blue-100 rounded-2xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Section 2: Phones & Front Desk */}
      <section className="py-20 px-6 bg-white border-b border-slate-100">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Problem */}
            <div>
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6">
                    <Phone size={24} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Phones always ringing</h2>
                <p className="text-lg text-slate-600 mb-8">
                    Your staff is buried in calls about hours, directions, and simple appointments. Patients get frustrated with hold times and voicemail tag.
                </p>

                <div className="space-y-6">
                    <FeatureBlock 
                        title="AI answering phone & chat" 
                        desc="Handles 100% of calls instantly. Answers common FAQs, schedules appointments, and takes messages."
                    />
                    <FeatureBlock 
                        title="Smart handoff to humans" 
                        desc="Detects complex medical issues or upset patients and transfers them to your staff immediately."
                    />
                    <FeatureBlock 
                        title="After-hours & weekend coverage" 
                        desc="Captures leads and helps patients even when your office is closed."
                    />
                </div>
            </div>

            {/* Right: Solution UI */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-lg">
                <h3 className="font-bold text-slate-800 mb-4">Incoming Call Queue</h3>
                <div className="space-y-3">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 opacity-60">
                         <div className="flex justify-between mb-2">
                             <span className="font-bold text-slate-700">Unknown</span>
                             <span className="text-xs text-slate-400">10:42 AM</span>
                         </div>
                         <div className="text-xs text-slate-500">Missed call. Voicemail transcription ready.</div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-blue-500 relative">
                         <div className="absolute top-2 right-2 px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded">Live</div>
                         <div className="flex justify-between mb-2">
                             <span className="font-bold text-slate-800">Jane Doe</span>
                             <span className="text-xs text-slate-400">10:45 AM</span>
                         </div>
                         <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 italic mb-2">
                            "Hi, I'm running 15 minutes late for my appointment with Dr. Smith..."
                         </div>
                         <div className="text-xs font-semibold text-blue-600 flex items-center gap-1">
                             <Activity size={12} /> AI responding: "No problem, I'll update the team."
                         </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 opacity-60">
                         <div className="flex justify-between mb-2">
                             <span className="font-bold text-slate-700">Mark Z.</span>
                             <span className="text-xs text-slate-400">10:30 AM</span>
                         </div>
                         <div className="text-xs text-slate-500">Appointment scheduled for Tuesday.</div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Section 3: Insurance & Money */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="container mx-auto">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
                 <div>
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                        <CreditCard size={24} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Insurance, billing & patient-friendly collections</h2>
                    <p className="text-lg text-slate-600">
                        Stop chasing payments and explaining deductibles all day. We handle the awkward money conversations with clarity and empathy.
                    </p>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {/* Cards */}
                     <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                         <Shield className="text-blue-600 mb-3" size={24} />
                         <h4 className="font-bold text-slate-800 mb-2">Eligibility helper</h4>
                         <p className="text-sm text-slate-600">Collects insurance card / plan info upfront and reminds your staff who needs checks.</p>
                     </div>
                     <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                         <FileText className="text-blue-600 mb-3" size={24} />
                         <h4 className="font-bold text-slate-800 mb-2">Bill explanation</h4>
                         <p className="text-sm text-slate-600">Explains deductibles, co-pays, and line items in plain language.</p>
                     </div>
                     <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm sm:col-span-2">
                         <Bell className="text-blue-600 mb-3" size={24} />
                         <h4 className="font-bold text-slate-800 mb-2">Gentle payment reminders</h4>
                         <p className="text-sm text-slate-600">Sends friendly, branded reminders with payment links and optional payment plans.</p>
                     </div>
                 </div>
             </div>

             {/* Money Flow Visual */}
             <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                 <h4 className="text-center text-slate-400 font-bold uppercase tracking-wider text-sm mb-8">The Automated Revenue Flow</h4>
                 <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative">
                     {/* Line background */}
                     <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
                     
                     <FlowStep icon={Shield} label="Eligibility Check" />
                     <ArrowRight className="text-slate-300 hidden md:block" />
                     <FlowStep icon={User} label="Patient Visit" />
                     <ArrowRight className="text-slate-300 hidden md:block" />
                     <FlowStep icon={FileText} label="Bill Explanation" />
                     <ArrowRight className="text-slate-300 hidden md:block" />
                     <FlowStep icon={Check} label="Payment Collected" highlight />
                 </div>
             </div>
        </div>
      </section>

      {/* Section 4: Scheduling */}
      <section className="py-20 px-6 bg-white border-b border-slate-100">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div className="order-2 lg:order-1 relative">
                  {/* Timeline UI */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                  
                  <div className="space-y-8 relative z-10">
                      <TimelineItem 
                        time="Booking Created" 
                        desc="Patient books for Tuesday at 3:00 PM."
                        icon={Calendar}
                        color="blue"
                      />
                      <TimelineItem 
                        time="24h Before" 
                        desc="AI sends SMS reminder: 'Confirm for tomorrow?'"
                        icon={Bell}
                        color="slate"
                      />
                      <TimelineItem 
                        time="Patient Replies" 
                        desc="'I can't make it. Can I come Thursday?'"
                        icon={MessageSquare}
                        color="orange"
                      />
                      <TimelineItem 
                        time="AI Resolved" 
                        desc="Rebooked for Thurs 10am. Calendar updated."
                        icon={Check}
                        color="green"
                      />
                  </div>
             </div>
             
             <div className="order-1 lg:order-2">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                    <Calendar size={24} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Rescheduling & no-show workflows</h2>
                <p className="text-lg text-slate-600 mb-8">
                    Missed appointments cost money. We make it incredibly easy for patients to notify you, reschedule, and actually show up.
                </p>
                <div className="space-y-4">
                    <HeroBullet text="Two-way reminders (Confirm / Reschedule / Cancel)" />
                    <HeroBullet text="AI collects new time preferences automatically" />
                    <HeroBullet text="No-show follow-up to re-engage lost patients" />
                </div>
             </div>
        </div>
      </section>

      {/* Section 5: Dashboard */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             {/* Left: Dashboard Image */}
             <div>
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
                        <div className="font-bold text-slate-800 flex items-center gap-2">
                            <Activity size={18} className="text-blue-600" /> Receptionist Dashboard
                        </div>
                        <div className="flex gap-2">
                             <div className="w-3 h-3 rounded-full bg-red-400"></div>
                             <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        </div>
                    </div>
                    <div className="p-6 bg-slate-50">
                        <div className="grid grid-cols-2 gap-4 mb-6">
                             <div className="bg-white p-4 rounded-xl border border-slate-100">
                                 <div className="text-xs text-slate-400 font-bold uppercase">Total Calls</div>
                                 <div className="text-2xl font-bold text-slate-800">142</div>
                             </div>
                             <div className="bg-white p-4 rounded-xl border border-slate-100">
                                 <div className="text-xs text-slate-400 font-bold uppercase">Actions Handled</div>
                                 <div className="text-2xl font-bold text-green-600">89%</div>
                             </div>
                        </div>
                        <div className="space-y-3">
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">SJ</div>
                                <div>
                                    <div className="text-sm font-bold text-slate-800">Sarah Jenkins</div>
                                    <div className="text-xs text-slate-500">Scheduled for Dr. Lee</div>
                                </div>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">!</div>
                                <div>
                                    <div className="text-sm font-bold text-slate-800">Billing Question</div>
                                    <div className="text-xs text-slate-500">Requires staff attention</div>
                                </div>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm flex gap-3 opacity-70">
                                <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs">MT</div>
                                <div>
                                    <div className="text-sm font-bold text-slate-800">Mike T.</div>
                                    <div className="text-xs text-slate-500">Asked about hours</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>

             {/* Right: Text */}
             <div>
                 <h2 className="text-3xl font-bold text-slate-900 mb-4">AI Receptionist Dashboard</h2>
                 <p className="text-lg text-slate-600 mb-8">
                     See every call and conversation your assistant handles, without digging through voicemails.
                 </p>
                 <ul className="space-y-6">
                     <HeroBullet text="Who contacted you, when & why" />
                     <HeroBullet text="Short summaries, transcripts & recordings" />
                     <HeroBullet text="Instant alerts or daily digests" />
                     <HeroBullet text="Optional sync to EHR / CRM / ticketing" />
                 </ul>
             </div>
        </div>
      </section>

      {/* Section 6: Mini Process */}
      <section className="py-16 px-6 bg-white border-b border-slate-100">
          <div className="container mx-auto text-center">
               <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-8">
                   <div className="flex flex-col items-center">
                       <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold mb-3">1</div>
                       <p className="font-medium text-slate-800">Share FAQs & Rules</p>
                   </div>
                   <ArrowRight className="text-slate-300 hidden md:block" />
                   <div className="flex flex-col items-center">
                       <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold mb-3">2</div>
                       <p className="font-medium text-slate-800">We configure flows</p>
                   </div>
                   <ArrowRight className="text-slate-300 hidden md:block" />
                   <div className="flex flex-col items-center">
                       <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mb-3">3</div>
                       <p className="font-medium text-slate-800">Go live</p>
                   </div>
               </div>
               <button onClick={() => onNavigate('home')} className="text-blue-600 font-bold hover:underline">
                   See full setup process →
               </button>
          </div>
      </section>

      {/* Section 7: CTA */}
      <section className="py-24 px-6 bg-blue-600 text-white text-center">
          <div className="container mx-auto max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to see these workflows with your clinic’s info?</h2>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:bg-slate-50 transition-all">
                  Get a tailored demo
              </button>
          </div>
      </section>
    </div>
  );
};

// Helper Components
const HeroBullet: React.FC<{text: string}> = ({text}) => (
    <div className="flex items-center gap-3">
        <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Check size={12} strokeWidth={3} />
        </div>
        <span className="text-slate-700 font-medium">{text}</span>
    </div>
);

const FeatureBlock: React.FC<{title: string, desc: string}> = ({title, desc}) => (
    <div>
        <h4 className="text-lg font-bold text-slate-800 mb-1 flex items-center gap-2">
            <Check size={18} className="text-blue-600" /> {title}
        </h4>
        <p className="text-slate-600 text-sm leading-relaxed pl-7">{desc}</p>
    </div>
);

const FlowStep: React.FC<{icon: any, label: string, highlight?: boolean}> = ({icon: Icon, label, highlight}) => (
    <div className={`flex flex-col items-center gap-2 ${highlight ? 'text-blue-600' : 'text-slate-500'}`}>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border ${highlight ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-100'}`}>
            <Icon size={24} />
        </div>
        <span className="font-bold text-sm">{label}</span>
    </div>
);

const TimelineItem: React.FC<{time: string, desc: string, icon: any, color: string}> = ({time, desc, icon: Icon, color}) => {
    const bgColors: Record<string, string> = {
        blue: 'bg-blue-100 text-blue-600',
        slate: 'bg-slate-100 text-slate-600',
        orange: 'bg-orange-100 text-orange-600',
        green: 'bg-green-100 text-green-600'
    };

    return (
        <div className="flex gap-4 items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white shadow-sm ${bgColors[color]}`}>
                <Icon size={20} />
            </div>
            <div>
                <div className="text-xs font-bold uppercase text-slate-400 mb-0.5">{time}</div>
                <div className="font-medium text-slate-800">{desc}</div>
            </div>
        </div>
    )
}

export default WhatWeDo;