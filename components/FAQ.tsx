import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

const faqs: FAQItem[] = [
  {
    question: "Will this replace my front desk staff?",
    answer: "No. It handles repetitive calls and messages so your team can focus on in-person patients and complex cases. It's a tool to reduce burnout, not people."
  },
  {
    question: "Do I need complex integrations to start?",
    answer: "No. Most clinics start with web chat, SMS, and email-based workflows. We can launch these in days. Deeper EHR integrations are optional and can come later."
  },
  {
    question: "Is it safe for patients and compliant?",
    answer: "We focus on non-clinical use cases (admin, billing, scheduling). We add custom guardrails, tone rules, and strict conversation boundaries to ensure patient safety."
  },
  {
    question: "How do we know it's working?",
    answer: "You get a simple dashboard showing how many conversations occurred, what % were fully handled by AI, and exactly where handoffs happened."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Common questions from clinics like yours</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-bold text-slate-800">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
            <p className="text-slate-600">Still have questions?</p>
            <a href="#" className="text-blue-600 font-bold hover:underline mt-1 inline-block">Contact our team</a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;