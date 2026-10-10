"use client";
import React, { useState } from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const MessageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>);
const WhatsAppIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M12.031 2.016A9.97 9.97 0 002.04 12c0 1.63.398 3.228 1.156 4.672l-1.572 5.753 5.877-1.541a9.96 9.96 0 004.53 1.082h.005c5.503 0 9.975-4.473 9.975-9.976a9.97 9.97 0 00-2.92-7.054 9.97 9.97 0 00-7.06-2.92zm0 1.677c4.58 0 8.3 3.722 8.3 8.307a8.303 8.303 0 01-8.3 8.307 8.28 8.28 0 01-4.218-1.152l-.302-.178-3.136.822.836-3.056-.195-.31A8.28 8.28 0 013.716 12c0-4.585 3.72-8.307 8.315-8.307zm4.72 11.233c-.258-.13-1.528-.754-1.764-.842-.236-.086-.41-.13-.58.13-.173.258-.668.841-.818 1.014-.15.172-.3.193-.56.064-1.393-.687-2.457-1.464-3.415-3.097-.098-.168.082-.149.336-.653.086-.172.043-.323-.021-.452-.064-.13-.58-1.398-.795-1.914-.208-.5-.42-.43-.58-.438l-.495-.008c-.172 0-.452.064-.688.323-.236.258-.903.882-.903 2.152 0 1.27.925 2.497 1.054 2.67.13.172 1.821 2.778 4.412 3.873.618.261 1.1.416 1.478.532.618.197 1.182.169 1.626.103.5-.075 1.528-.624 1.743-1.227.215-.603.215-1.119.15-1.228-.064-.107-.236-.172-.494-.301z" clipRule="evenodd" /></svg>);
const ChevronDownIcon = ({ isOpen }: { isOpen: boolean }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`}><polyline points="6 9 12 15 18 9"></polyline></svg>);

// --- Pre-defined FAQ Data ---
const faqs = [
  {
    question: "Are the cohorts pre-recorded or live?",
    answer: "All our cohorts at Vidhyora are 100% live and interactive via Zoom. We do not believe in pre-recorded tutorials. You will be learning directly from industry experts in real-time."
  },
  {
    question: "What happens if I miss a live session?",
    answer: "We understand that professionals have busy schedules. High-quality recordings of every live session are uploaded to your secure LMS Dashboard within 24 hours of the class concluding."
  },
  {
    question: "How do I access my course certificate?",
    answer: "Once you complete your required assignments and pass the checkpoint exams, your blockchain-verified certificate will be generated automatically and available for download in the 'Certificates' section of your Student Hub."
  },
  {
    question: "Do I need coding experience for the Generative AI Bootcamp?",
    answer: "No prior coding experience is required. We teach you everything from the ground up, focusing on No-Code AI workflows, Prompt Engineering, and practical implementations."
  },
  {
    question: "Do you offer private corporate training?",
    answer: "Yes, we provide custom-tailored private cohorts for organizations looking to upskill their workforce in Generative AI and Leadership. Please visit our 'Corporate Training' page to request a proposal."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // --- WhatsApp Submit Handler ---
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Formatting the message for WhatsApp
    const waMessage = `Hello Vidhyora Support Team, I have a query from the website.\n\n*Name:* ${name}\n*Email:* ${email || 'Not provided'}\n*Question:* ${message}`;
    
    // URL Encoding the message
    const encodedMessage = encodeURIComponent(waMessage);
    
    // Redirecting to WhatsApp API with the specific phone number
    const whatsappUrl = `https://wa.me/919886629578?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
    
    // Clear form
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200 overflow-hidden font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-slate-950 border-b border-slate-800">
        <div className="absolute top-1/2 left-[10%] w-[600px] h-[600px] bg-blue-600/20 blur-[120px] pointer-events-none rounded-full mix-blend-screen"></div>
        <div className="absolute top-1/2 right-[10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] pointer-events-none rounded-full mix-blend-screen"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
            <MessageIcon /> Support Center
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Questions.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our live cohorts, certifications, and technical setup. Can't find your answer? Ask us directly.
          </p>
        </div>
      </section>

      {/* 2. FAQ CONTENT & CONTACT FORM */}
      <section className="py-24 relative z-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            
            {/* LEFT: FAQ Accordion */}
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-8 duration-[800ms]">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-8">Common Queries</h2>
              
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div 
                    key={idx} 
                    className={`bg-white border transition-all duration-300 rounded-2xl overflow-hidden ${openIndex === idx ? 'border-blue-300 shadow-[0_10px_30px_-10px_rgba(37,99,235,0.15)]' : 'border-slate-200 shadow-sm hover:border-slate-300'}`}
                  >
                    <button 
                      onClick={() => toggleFAQ(idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                    >
                      <span className={`font-bold text-lg transition-colors ${openIndex === idx ? 'text-blue-700' : 'text-slate-800'}`}>
                        {faq.question}
                      </span>
                      <ChevronDownIcon isOpen={openIndex === idx} />
                    </button>
                    
                    {/* Collapsible Content */}
                    <div 
                      className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === idx ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <p className="text-slate-600 font-medium leading-relaxed pt-2 border-t border-slate-100">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: WhatsApp Form Card */}
            <div className="w-full lg:w-[450px] shrink-0 animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] delay-200">
              <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] sticky top-32">
                
                <div className="w-14 h-14 bg-[#25D366]/10 text-[#25D366] rounded-2xl flex items-center justify-center mb-6 border border-[#25D366]/20">
                  <WhatsAppIcon />
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Ask a Question</h3>
                <p className="text-slate-500 font-medium mb-8 text-sm">
                  Submit your query below and our team will get back to you instantly via WhatsApp.
                </p>

                <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Email Address (Optional)</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Your Question *</label>
                    <textarea 
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How do I access the live cohort recordings?"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium text-slate-900 placeholder-slate-400 resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-xl font-black text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-[#25D366]/20 hover:-translate-y-1 active:scale-95"
                  >
                    <WhatsAppIcon /> Send via WhatsApp
                  </button>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}