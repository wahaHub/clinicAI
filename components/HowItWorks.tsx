import React from 'react';
import { Clock, Settings, Rocket, BarChart3, CheckCircle, Shield, AlertTriangle, Database, ArrowRight, UploadCloud, Eye, ThumbsUp, Layers, UserCheck, Lock } from 'lucide-react';

interface HowItWorksProps {
  onNavigate: (page: 'home' | 'product' | 'how-it-works') => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Section 1: Hero */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            Go live in weeks, <span className="text-blue-600">not months</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A simple 4-step setup that doesn’t require an IT team, complex servers, or new software.
          </p>
        </div>
      </section>

      {/* Section 2: 4-Step Timeline */}
      <section className="py-12 px-6 bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-100 mb-2">01</div>
                <h3 className="font-bold text-slate-900 mb-2">Quick Discovery</h3>
                <p className="text-sm text-slate-500">We learn your basic info: hours, services, and insurance rules.</p>
             </div>
             <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-100 mb-2">02</div>
                <h3 className="font-bold text-slate-900 mb-2">Configure & Train</h3>
                <p className="text-sm text-slate-500">We load your FAQs into the AI and set the tone.</p>
             </div>
             <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-100 mb-2">03</div>
                <h3 className="font-bold text-slate-900 mb-2">Start Small</h3>
                <p className="text-sm text-slate-500">Launch on a low-risk channel like web chat first.</p>
             </div>
             <div className="text-center md:text-left">
                <div className="text-4xl font-bold text-blue-100 mb-2">04</div>
                <h3 className="font-bold text-slate-900 mb-2">Rollout</h3>
                <p className="text-sm text-slate-500">Review conversations and slowly turn on more features.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Section 3: We Do vs You Do Table */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Who does what? It's simple.</h2>
                <p className="text-lg text-slate-600">
                    The heavy technical lifting is on us. You just provide the materials and say "OK".
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                {/* We Do */}
                <div className="p-8 md:p-12 md:border-r border-slate-100 bg-blue-50/30">
                    <h3 className="text-xl font-bold text-blue-700 mb-6 flex items-center gap-2">
                        <CheckCircle size={22} /> What We Do
                    </h3>
                    <ul className="space-y-6">
                        <li className="flex gap-4">
                            <div className="mt-1 bg-white p-1.5 rounded-lg text-blue-600 shadow-sm"><Layers size={18} /></div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Structure your content</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">We organize your existing PDFs, website links, and messy notes into a structured knowledge base.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 bg-white p-1.5 rounded-lg text-blue-600 shadow-sm"><Settings size={18} /></div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Design the Logic</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">We write the prompts and rules so the AI answers consistently and stays compliant.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 bg-white p-1.5 rounded-lg text-blue-600 shadow-sm"><BarChart3 size={18} /></div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Monitor & Optimize</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">We watch the dashboard after launch and help you tweak answers as real questions come in.</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* You Do */}
                <div className="p-8 md:p-12">
                     <h3 className="text-xl font-bold text-slate-700 mb-6 flex items-center gap-2">
                        <UserCheck size={22} /> What You Do
                     </h3>
                     <ul className="space-y-6">
                        <li className="flex gap-4">
                            <div className="mt-1 bg-slate-100 p-1.5 rounded-lg text-slate-600"><UploadCloud size={18} /></div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Send us materials</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">Just email us your FAQ doc, website URL, and any standard forms you use.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 bg-slate-100 p-1.5 rounded-lg text-slate-600"><Eye size={18} /></div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Review drafts</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">Take a quick look at the key responses (welcome message, billing answers) we set up.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 bg-slate-100 p-1.5 rounded-lg text-slate-600"><ThumbsUp size={18} /></div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Say "OK"</h4>
                                <p className="text-sm text-slate-600 leading-relaxed mt-1">Give the final green light on what goes live and what needs a small tweak.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Section 4: Start Small Options */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
                 <h2 className="text-3xl font-bold text-slate-900 mb-4">Start small. Don't turn everything on at once.</h2>
                 <p className="text-slate-600 text-lg">Choose a starting point that feels comfortable for your team.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Option A */}
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6 text-slate-600 font-bold text-lg">A</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">FAQ & Rescheduling Only</h3>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                        **No money, no insurance.** <br/>
                        Just help front desk block common phone questions and handle appointment rescheduling/no-show checks.
                    </p>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Includes</div>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-green-500" /> Auto-reply to FAQs</li>
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-green-500" /> Cancel / Reschedule</li>
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-green-500" /> After-hours triage</li>
                    </ul>
                </div>

                {/* Option B */}
                <div className="bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-xl relative transform md:-translate-y-2">
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase">Recommended</div>
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 font-bold text-lg">B</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Front Desk + Basic Billing</h3>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                        **Adds basic bill explanations.**<br/>
                        Explain co-pays and deductibles simply. Complex disputes still go to humans.
                    </p>
                    <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Includes</div>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-blue-500" /> Everything in Option A</li>
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-blue-500" /> Explain "Why this bill?"</li>
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-blue-500" /> Policy explanations</li>
                    </ul>
                </div>

                 {/* Option C */}
                 <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-green-600 font-bold text-lg">C</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Full Suite (Add Later)</h3>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                        **Add Insurance & Collections.**<br/>
                        Once A & B are running smooth, add eligibility checks and gentle payment reminders.
                    </p>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Includes</div>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-green-500" /> Everything in Option B</li>
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-green-500" /> Eligibility checks</li>
                        <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={14} className="text-green-500" /> Payment collection</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Section 5: Guardrails */}
      <section className="py-20 px-6 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
                 <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                    <Lock size={24} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">The AI has guardrails. You are in control.</h2>
                <p className="text-lg text-slate-600 mb-8">
                    The AI is your tool, not a black box that says whatever it wants. You define the rules.
                </p>
                
                <div className="space-y-6">
                     <div className="flex gap-4">
                        <div className="mt-1 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs flex-shrink-0">1</div>
                        <div>
                            <h4 className="font-bold text-slate-800">You Define Limits</h4>
                            <p className="text-sm text-slate-600">Tell us what AI <strong>cannot</strong> say. (e.g., "Never give diagnosis", "Never recommend specific medication", "Refer emergencies to 911").</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <div className="mt-1 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs flex-shrink-0">2</div>
                        <div>
                            <h4 className="font-bold text-slate-800">You Review Scripts</h4>
                            <p className="text-sm text-slate-600">You approve the exact wording for sensitive topics like welcome messages, late fees, or collections tone.</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <div className="mt-1 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs flex-shrink-0">3</div>
                        <div>
                            <h4 className="font-bold text-slate-800">Smart Escalation</h4>
                            <p className="text-sm text-slate-600">You decide when to hand off. (e.g. "If patient says 'lawyer'", "If patient is angry", "If patient mentions suicide" -> Immediate human alert).</p>
                        </div>
                     </div>
                </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Shield size={20} className="text-blue-600"/> What We Provide
                </h3>
                <p className="text-slate-600 text-sm mb-6">We don't just set it and forget it. We help you monitor safety.</p>
                
                <ul className="space-y-4">
                    <li className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <div className="font-bold text-slate-800 text-sm mb-1">Full Transparency</div>
                        <p className="text-xs text-slate-500">Every conversation is logged. You can search, read transcripts, or listen to audio at any time.</p>
                    </li>
                    <li className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <div className="font-bold text-slate-800 text-sm mb-1">Regular "Tune-ups"</div>
                        <p className="text-xs text-slate-500">We sit down periodically to review: What did the AI answer well? Where do we need to tweak the script? Should we add a new rule?</p>
                    </li>
                </ul>
            </div>
        </div>
      </section>

      {/* Section 6: IT & Integration */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-3xl text-center">
             <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Database size={32} />
             </div>
             <h2 className="text-3xl font-bold text-slate-900 mb-4">Almost no IT work needed</h2>
             <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Most clinics start without touching their EHR or existing systems at all. <br/>
                We use simple channels: <strong>Website Chat, SMS, Email Summaries, Call Forwarding.</strong>
             </p>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-left md:text-center text-sm text-slate-600 inline-block">
                Deep integrations (like connecting to Epic, Athena, or billing software) are optional and can be done later, <br className="hidden md:block" />
                only when you feel ready for a deeper workflow.
             </div>
        </div>
      </section>

      {/* Section 7: Footer CTA */}
      <section className="py-24 px-6 bg-blue-600 text-white text-center">
          <div className="container mx-auto max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to see what setup would look like for your clinic?</h2>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2 mx-auto">
                  Book a 15-minute implementation call <ArrowRight size={20} />
              </button>
          </div>
      </section>
    </div>
  );
};

export default HowItWorks;