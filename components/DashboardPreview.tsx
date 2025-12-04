import React from 'react';
import { Check, Phone, MessageSquare, Calendar, AlertCircle, Search, Bell } from 'lucide-react';

const DashboardPreview: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white border-b border-slate-100">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Dashboard Mockup */}
        <div className="relative order-2 lg:order-1">
          {/* Main Card */}
          <div className="bg-slate-50 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative z-10">
            
            {/* Mock Header */}
            <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center">
              <div className="flex items-center gap-4">
                 <div className="font-bold text-slate-800">Dashboard</div>
                 <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-xs text-slate-500 w-48">
                    <Search size={14} /> <span>Search patients...</span>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 <div className="relative">
                    <Bell size={18} className="text-slate-400" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                 </div>
                 <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">OA</div>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6">
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <div className="text-xs text-slate-500 font-medium uppercase mb-1">Total Calls</div>
                        <div className="text-2xl font-bold text-slate-800">42</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <div className="text-xs text-slate-500 font-medium uppercase mb-1">Appts Booked</div>
                        <div className="text-2xl font-bold text-green-600">12</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <div className="text-xs text-slate-500 font-medium uppercase mb-1">Action Needed</div>
                        <div className="text-2xl font-bold text-orange-500">3</div>
                    </div>
                </div>

                {/* List Section */}
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold text-slate-800 text-sm">Recent Activity</h4>
                        <span className="text-xs text-blue-600 font-medium cursor-pointer">View all</span>
                    </div>

                    <div className="space-y-3">
                        {/* Item 1 */}
                        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                                <Calendar size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between mb-1">
                                    <span className="font-bold text-slate-800 text-sm">Sarah Jenkins</span>
                                    <span className="text-xs text-slate-400">2m ago</span>
                                </div>
                                <div className="text-xs text-slate-500 truncate">
                                    Rescheduled check-up to Tue 2pm.
                                </div>
                            </div>
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-md">Solved</span>
                        </div>

                        {/* Item 2 */}
                        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                                <MessageSquare size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between mb-1">
                                    <span className="font-bold text-slate-800 text-sm">Mike Thompson</span>
                                    <span className="text-xs text-slate-400">15m ago</span>
                                </div>
                                <div className="text-xs text-slate-500 truncate">
                                    Asked about Blue Cross coverage.
                                </div>
                            </div>
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-md">Solved</span>
                        </div>

                         {/* Item 3 */}
                         <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0">
                                <AlertCircle size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between mb-1">
                                    <span className="font-bold text-slate-800 text-sm">Unknown Caller</span>
                                    <span className="text-xs text-slate-400">1h ago</span>
                                </div>
                                <div className="text-xs text-slate-500 truncate">
                                    Complex billing question. Needs staff.
                                </div>
                            </div>
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-[10px] font-bold uppercase rounded-md">Flagged</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
          
          {/* Decorative blur behind */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
        </div>

        {/* Right: Text Content */}
        <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                See everything your AI receptionist handles
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                A simple dashboard shows who reached out, what they needed, and how the assistant responded — so you’re always in control without listening to every call.
            </p>

            <ul className="space-y-6">
                <ListItem text="At a glance, see who contacted you, when, and for what (new patient, reschedule, billing question, etc.)." />
                <ListItem text="Review short call / chat summaries, with optional transcripts and audio when you need more detail." />
                <ListItem text="Get instant alerts or daily digests of new contacts and high-priority conversations." />
                <ListItem text="Sync key details back into your existing tools (EHR / CRM / ticketing) to keep everything up to date." />
            </ul>
        </div>
      </div>
    </section>
  );
};

const ListItem: React.FC<{ text: string }> = ({ text }) => (
    <li className="flex gap-4 items-start">
        <div className="mt-1 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
            <Check size={14} strokeWidth={3} />
        </div>
        <span className="text-slate-700 leading-relaxed">{text}</span>
    </li>
);

export default DashboardPreview;