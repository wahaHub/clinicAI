import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Sparkles, User, Bot } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

const LiveDemo: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm the AI assistant for Oakwood Family Clinic. I can help with appointments, insurance questions, or general info. How can I help you today?" }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      if (process.env.API_KEY) {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          
          // Construct history for context
          // Note: In a real app, we'd manage chat history state more robustly with the ChatSession API
          // Here we do a single turn generation for simplicity of the demo with instructions
          const systemInstruction = `
            You represent 'Oakwood Family Clinic'. 
            Tone: Professional, warm, empathetic, concise.
            Facts:
            - Hours: M-F 9am-5pm, Sat 9am-12pm.
            - Insurance: Accepted (Blue Cross, Aetna, Medicare, Cigna). PPO accepted. HMO requires referral.
            - Services: Family medicine, pediatrics, vaccinations.
            - Location: 123 Maple Ave.
            - Billing: Co-pays due at visit.
            
            Task: Answer the patient's question based on these facts. If it's a medical emergency, tell them to call 911. 
            Keep answers short (under 50 words) like a chat message.
          `;

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { role: 'user', parts: [{ text: systemInstruction + "\n\nUser Question: " + userMsg.text }] }
            ]
          });

          const reply = response.text || "I'm sorry, I couldn't process that right now. Please call our office.";
          setMessages(prev => [...prev, { role: 'model', text: reply }]);
      } else {
        // Fallback simulation if no API key is present in environment (safe failover for demo)
        await new Promise(resolve => setTimeout(resolve, 1500));
        const simReply = getSimulatedResponse(userMsg.text);
        setMessages(prev => [...prev, { role: 'model', text: simReply }]);
      }
    } catch (error) {
      console.error("AI Error:", error);
      // Fallback on error
      const errorReply = "I apologize, I'm having trouble connecting to the schedule right now. Please try again in a moment.";
      setMessages(prev => [...prev, { role: 'model', text: errorReply }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getSimulatedResponse = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes('insurance') || lower.includes('blue cross') || lower.includes('ppo')) {
      return "Yes, we accept Blue Cross PPO and most major insurance plans including Aetna and Medicare. Please bring your insurance card to your visit so we can verify your eligibility.";
    }
    if (lower.includes('appointment') || lower.includes('schedule') || lower.includes('book')) {
      return "I can help with that. We have openings this Thursday at 10:00 AM or Friday at 2:30 PM. Do either of those work for you?";
    }
    if (lower.includes('cost') || lower.includes('bill') || lower.includes('price')) {
        return "Standard visits typically have a co-pay ranging from $20-$50 depending on your plan. For specific procedure costs, we can provide an estimate after we verify your insurance.";
    }
    return "Thank you for asking. Could you please clarify? I can help with appointments, insurance, or clinic hours.";
  };

  return (
    <section className="py-24 px-6 bg-blue-50" id="demo">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left: CTA & Info */}
          <div className="p-10 lg:p-14 flex flex-col justify-center space-y-8 bg-white relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles size={14} /> Live Demo
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Try it like your patients would
              </h2>
              <p className="text-slate-600 text-lg">
                Type a common question from your clinic and see how our AI handles it with empathy and accuracy.
              </p>
            </div>

            <div className="space-y-4">
                <p className="font-semibold text-slate-800">Try asking:</p>
                <button onClick={() => setInput("Do you take Blue Cross PPO?")} className="block w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-600 text-sm transition-colors border border-slate-200">
                    "Do you take Blue Cross PPO?"
                </button>
                <button onClick={() => setInput("I need to reschedule my appointment.")} className="block w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-600 text-sm transition-colors border border-slate-200">
                    "I need to reschedule my appointment."
                </button>
            </div>

            <p className="text-xs text-slate-400">
                This is a generic demo. In your clinic, we train it on your own FAQs, policies, and workflows.
            </p>
          </div>

          {/* Right: Chat Interface */}
          <div className="bg-slate-50 border-l border-slate-100 flex flex-col h-[600px] lg:h-auto">
            {/* Header */}
            <div className="bg-white p-4 border-b border-slate-100 flex items-center gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-md">
                    <Bot size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 text-sm">Oakwood Clinic AI</h3>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-xs text-slate-500 font-medium">Online Now</span>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-200' : 'bg-blue-600 text-white'}`}>
                            {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                        </div>
                        <div className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                            msg.role === 'user' 
                            ? 'bg-white text-slate-800 rounded-tr-none border border-slate-100' 
                            : 'bg-blue-600 text-white rounded-tl-none'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3">
                         <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white">
                            <Bot size={16} />
                        </div>
                        <div className="bg-blue-600 p-4 rounded-2xl rounded-tl-none w-16 flex items-center justify-center">
                            <Loader2 size={16} className="animate-spin text-white/70" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-100">
                <div className="relative">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a message..."
                        className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                        disabled={isLoading}
                    />
                    <button 
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="absolute right-2 top-2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemo;