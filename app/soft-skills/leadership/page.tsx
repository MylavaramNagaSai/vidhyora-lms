"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const CompassIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-amber-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const HeartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>);
const FlagIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>);
const ShieldIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>);

export default function LeadershipPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-amber-200">
      
      {/* 1. HERO SECTION (With Floating Physics & Depth) */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-amber-500/10 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000"></div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-500/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border-amber-200 border text-amber-700 font-black text-[10px] tracking-widest uppercase mb-6 hover:scale-105 transition-transform cursor-default">
              Module 02 • Soft Skills
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Leadership & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">Emotional Intelligence.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Great leaders aren't born; they are forged. Master emotional regulation, team alignment, and the psychological frameworks required to lead high-performance teams through adversity.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Soft+Skills" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 shadow-amber-500/20 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/30 group">
                Explore Leadership Courses 
                <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 30+ hours of management frameworks</p>
            </div>
          </div>

          {/* Floating Hero Card with Physics Hover */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 relative overflow-hidden transition-all duration-700 ease-out transform group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(245,158,11,0.15)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-100 to-transparent opacity-50 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-125"></div>
              
              {/* Bouncing Icon */}
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-8 border border-amber-100 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <CompassIcon />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Emotional Intelligence (EQ) Mastery",
                  "Situational & Adaptive Leadership",
                  "Building High-Trust Environments",
                  "Coaching & Mentorship Frameworks",
                  "Crisis Management & Resilience"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 transform transition-all duration-500 hover:translate-x-2">
                    <CheckCircleIcon />
                    <span className="text-slate-700 font-bold leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DATA & METRICS SECTION (Dark Premium) */}
      <section className="bg-slate-950 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 blur-[100px] rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">71%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">EQ Over IQ</p>
              <p className="text-slate-500 text-xs mt-3">Top employers value Emotional Intelligence over IQ for senior management roles.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">4x</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Retention Rate</p>
              <p className="text-slate-500 text-xs mt-3">Leaders with high EQ retain their top-performing talent four times longer.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">+$29k</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Income Premium</p>
              <p className="text-slate-500 text-xs mt-3">Average annual salary bump for professionals with certified management skills.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE (Heavy Physics) */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">The architecture of empathy.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Transitioning from an individual contributor to a manager is the hardest leap in business. We teach you how to shift from "doing the work" to "enabling others to do the work."
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Emotional Intelligence (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 hover:border-amber-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)] group overflow-hidden relative cursor-default">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150 group-hover:bg-amber-100"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <HeartIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Emotional Intelligence (EQ)</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Self-awareness is the foundation of leadership. Master the four pillars of EQ: Self-Awareness, Self-Management, Social Awareness, and Relationship Management to navigate complex office dynamics.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Self-Regulation", "Active Empathy", "Trigger Management", "Cognitive Bias"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-colors group-hover:bg-amber-50 group-hover:text-amber-700">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Vision & Alignment (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(239,68,68,0.2)] group relative overflow-hidden cursor-default">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-red-900/30 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-red-400 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                <FlagIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Vision & Alignment</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Learn how to translate high-level company goals into actionable, inspiring objectives for your team.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-red-950 border border-red-800 text-red-400 text-xs font-bold rounded-lg">Strategic OKRs</span>
              </div>
            </div>
          </div>

          {/* Card 3: Coaching (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-orange-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.15)] group cursor-default">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <CompassIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Mentorship</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Move from micro-manager to coach. Master the GROW model for developing junior talent internally.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-lg transition-colors group-hover:bg-orange-100">The GROW Model</span>
              </div>
            </div>
          </div>

          {/* Card 4: Crisis Management (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-8 border border-amber-400 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.3)] group relative overflow-hidden cursor-default">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <ShieldIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Crisis Management & Resilience</h3>
              <p className="text-amber-50 font-medium mb-8 max-w-md">
                True leadership is tested during chaos. Learn psychological safety frameworks, how to deliver bad news transparently, and how to maintain team morale during layoffs or massive corporate pivots.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Psychological Safety", "Radical Candor", "Burnout Prevention", "Change Management"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-black/20 backdrop-blur-md text-white border border-white/20 text-xs font-bold rounded-lg hover:bg-white/30 transition-colors cursor-pointer">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. WHO IS THIS FOR SECTION */}
      <section className="bg-white border-t border-slate-200 py-24">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Essential for modern leadership.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">New Managers</h4>
              <p className="text-slate-600 font-medium text-sm">Make the hardest leap in business smoothly. Stop doing the work yourself and learn how to scale your output through a team.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Startup Founders</h4>
              <p className="text-slate-600 font-medium text-sm">Culture is defined by behavior. Learn how to establish psychological safety and high standards in a fast-paced environment.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Senior Executives</h4>
              <p className="text-slate-600 font-medium text-sm">Refine your leadership philosophy. Audit your blind spots and learn advanced frameworks for managing other managers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Lead with empathy. <br/> Execute with authority.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Leadership tracks today and gain access to behavioral assessments, management templates, and executive coaching.</p>
          <Link href="/courses?category=Soft+Skills" className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-amber-500/20 hover:-translate-y-1 group">
            Browse Leadership Courses 
            <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
          </Link>
        </div>
      </section>
      
    </main>
  );
}