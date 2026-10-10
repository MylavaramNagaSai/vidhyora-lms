"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const SparklesIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 3v18"></path><path d="M3 12h18"></path><path d="m8.5 8.5 7 7"></path><path d="m15.5 8.5-7 7"></path></svg>);
const BotIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>);
const MessageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>);
const ZapIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>);
const ImageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-purple-400 shrink-0 mt-0.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);

export default function GenAIBootcampPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-purple-200 overflow-hidden font-sans">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        @keyframes blob-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.2); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        .animate-blob { animation: blob-spin 20s linear infinite; }
      `}} />

      {/* 1. CINEMATIC HERO SECTION (Dark Mode + Purple/Indigo Theme) */}
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden bg-slate-950">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-purple-600/20 blur-[150px] pointer-events-none rounded-full animate-blob mix-blend-screen"></div>
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-indigo-600/20 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-screen" style={{animationDelay: '-10s'}}></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
              Live Interactive Cohort
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
              Generative AI <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Bootcamp.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 font-medium mb-10 max-w-xl leading-relaxed">
              Master the art of prompting, build custom AI assistants, and automate your daily professional workflows in our intensive live training cohort.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <Link href="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-purple-600 hover:bg-purple-500 shadow-[0_0_40px_rgba(147,51,234,0.3)] hover:shadow-[0_0_60px_rgba(147,51,234,0.5)] text-white rounded-2xl font-black text-lg transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">Apply for Cohort <ArrowRightIcon /></span>
                <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
              </Link>
              <p className="text-sm font-bold text-slate-400">Strictly limited to 25 seats.</p>
            </div>
          </div>

          {/* Floating Hero Card */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000 animate-in fade-in slide-in-from-right-12 duration-[1000ms] delay-200">
            <div className="bg-slate-900/50 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-2 group-hover:shadow-[0_40px_80px_-20px_rgba(147,51,234,0.3)] group-hover:border-white/20">
              
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-purple-500/20 to-transparent rounded-bl-full transition-transform duration-700 group-hover:scale-150"></div>
              
              <div className="w-16 h-16 bg-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center mb-8 border border-purple-500/30 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                <SparklesIcon />
              </div>
              
              <h3 className="text-2xl font-black text-white mb-6 relative z-10 tracking-tight">Bootcamp Focus</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Advanced Prompt Engineering",
                  "Building Custom GPTs",
                  "No-Code AI Automations",
                  "AI Image & Video Generation",
                  "Enterprise AI Tool Integration"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 transform transition-all duration-500 hover:translate-x-2 text-slate-300 font-medium">
                    <CheckCircleIcon />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 2. STATS BANNER */}
      <section className="bg-white border-b border-slate-200 py-12 relative z-20 -mt-10 mx-6 lg:mx-auto max-w-[1000px] rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-purple-600">4</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Weeks Duration</p>
          </div>
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-indigo-500">10+</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">AI Tools Mastered</p>
          </div>
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-purple-600">100%</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Live Zoom Classes</p>
          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM */}
      <section className="py-32 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">What you will master.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            This is not a theoretical course. You will be hands-on from Day 1, applying Generative AI directly to real-world tasks, content creation, and business workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          
          {/* Card 1: Prompt Engineering (Large) */}
          <div className="md:col-span-2 bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(147,51,234,0.15)] group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-white text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 border border-slate-100">
                <MessageIcon />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Advanced Prompt Engineering</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-lg text-lg">
                Stop getting generic responses. Learn multi-shot prompting, persona adoption, and structured output formatting using frameworks like Chain-of-Thought to bend AI to your exact needs.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                {["ChatGPT Plus", "Claude 3.5 Sonnet", "Gemini Advanced"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Custom GPTs (Small, Dark) */}
          <div className="bg-slate-950 rounded-[2.5rem] p-10 border border-slate-800 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.3)] group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-indigo-900/40 blur-3xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-slate-900 text-indigo-400 rounded-2xl flex items-center justify-center mb-6 border border-slate-800 transition-transform duration-500 group-hover:-translate-y-2">
                <BotIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">Custom Assistants</h3>
              <p className="text-slate-400 font-medium mb-6">
                Build your own specialized AI agents. Train them on your private business documents so they operate exactly how your company requires.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-4 py-2 bg-indigo-950 border border-indigo-900 text-indigo-400 text-xs font-bold rounded-xl">Custom GPTs</span>
              </div>
            </div>
          </div>

          {/* Card 3: Image & Video Generation (Small) */}
          <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(236,72,153,0.15)] group relative overflow-hidden">
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-white text-fuchsia-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 border border-slate-100">
                <ImageIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Creative AI Media</h3>
              <p className="text-slate-600 font-medium mb-6">
                Generate cinematic images, marketing assets, and AI-driven video content without needing complex design software.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="inline-block px-4 py-2 bg-white border border-slate-200 text-fuchsia-600 text-xs font-bold rounded-xl shadow-sm">Midjourney</span>
                <span className="inline-block px-4 py-2 bg-white border border-slate-200 text-fuchsia-600 text-xs font-bold rounded-xl shadow-sm">Runway</span>
              </div>
            </div>
          </div>

          {/* Card 4: AI Automations (Large, Gradient) */}
          <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2.5rem] p-10 border border-indigo-500 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.4)] group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150 pointer-events-none"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md text-white rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12 border border-white/30">
                <ZapIcon />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">No-Code AI Workflows</h3>
              <p className="text-indigo-50 font-medium mb-8 max-w-lg text-lg">
                Connect AI directly into your daily operations. Learn how to trigger LLMs automatically to summarize emails, draft replies, analyze spreadsheets, and populate CRMs—all without writing code.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                {["Zapier", "Make.com", "OpenAI API", "Google Sheets"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-black/20 backdrop-blur-md border border-white/20 text-white text-xs font-bold rounded-xl">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="bg-slate-900 py-32 border-t border-slate-800 relative overflow-hidden text-center group">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none transform transition-transform duration-1000 group-hover:scale-125"></div>
        
        <div className="max-w-[800px] mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Ready to boost your productivity?</h2>
          <p className="text-slate-400 font-medium text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            The Generative AI Bootcamp requires no prior coding experience. Apply now to secure your spot in our next intake and transform how you work.
          </p>
          
          <Link href="/signup" className="inline-flex items-center justify-center gap-3 bg-purple-600 hover:bg-purple-500 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_0_40px_rgba(147,51,234,0.3)] hover:shadow-[0_0_60px_rgba(147,51,234,0.5)] hover:-translate-y-2 hover:scale-105 group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">Submit Application <ArrowRightIcon /></span>
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
          </Link>
        </div>
      </section>

    </main>
  );
}