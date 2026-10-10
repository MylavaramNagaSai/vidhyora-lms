"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const MicIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-violet-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const MessageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>);
const SparklesIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 3v18"></path><path d="M3 12h18"></path><path d="m8.5 8.5 7 7"></path><path d="m15.5 8.5-7 7"></path></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);

export default function CommunicationPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-violet-200">
      
      {/* 1. HERO SECTION (With Floating Physics & Depth) */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-violet-600/5 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000"></div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-rose-500/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 border-violet-100 border text-violet-600 font-black text-[10px] tracking-widest uppercase mb-6 hover:scale-105 transition-transform cursor-default">
              Module 01 • Soft Skills
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Communication & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-rose-500">Executive Presence.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Command the room. Master the art of public speaking, persuasive storytelling, and high-stakes executive messaging to exponentially elevate your leadership trajectory.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Soft+Skills" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-violet-600 hover:bg-violet-700 shadow-violet-600/20 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-600/30 group">
                Explore Communication Courses 
                <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 25+ hours of behavioral training</p>
            </div>
          </div>

          {/* Floating Hero Card with Physics Hover */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 relative overflow-hidden transition-all duration-700 ease-out transform group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(139,92,246,0.15)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-violet-100 to-transparent opacity-50 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-125"></div>
              
              {/* Bouncing Icon */}
              <div className="w-16 h-16 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center mb-8 border border-violet-100 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <MicIcon />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Public Speaking & Pitching",
                  "Persuasive Storytelling Architecture",
                  "Non-Verbal Authority & Body Language",
                  "Navigating Difficult Conversations",
                  "Presentation Design & Delivery"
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 blur-[100px] rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">93%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Non-Verbal Impact</p>
              <p className="text-slate-500 text-xs mt-3">Research shows tone and body language dictate the majority of message reception.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-rose-400 tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">10x</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Career Acceleration</p>
              <p className="text-slate-500 text-xs mt-3">Professionals with elite presentation skills are promoted 10x faster than peers.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">Top 1%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Eloquence Ranking</p>
              <p className="text-slate-500 text-xs mt-3">Our curriculum is designed to push your articulation into the top percentile.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE (Heavy Physics) */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">The mechanics of influence.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            We deconstruct the abstract concept of "charisma" into actionable, repeatable frameworks. Learn how to structure your thoughts, project your voice, and compel action in any environment.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Public Speaking (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 hover:border-violet-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(139,92,246,0.15)] group overflow-hidden relative cursor-default">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150 group-hover:bg-violet-100"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-6">
                <MicIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Public Speaking & Stage Presence</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Conquer stage fright and own the room. Learn vocal modulation, strategic pausing, spatial anchoring on stage, and how to project undeniable confidence to audiences of 10 or 10,000.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Vocal Modulation", "Spatial Anchoring", "Anxiety Control", "Impromptu Speaking"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-colors group-hover:bg-violet-50 group-hover:text-violet-700">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Storytelling (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(244,63,94,0.2)] group relative overflow-hidden cursor-default">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-rose-900/30 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-rose-400 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:-rotate-6">
                <SparklesIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Persuasive Storytelling</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Data tells, stories sell. Master narrative arcs, the "Hero's Journey" in business, and emotional hooks.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-rose-950 border border-rose-800 text-rose-400 text-xs font-bold rounded-lg">Narrative Frameworks</span>
              </div>
            </div>
          </div>

          {/* Card 3: Difficult Conversations (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-pink-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(236,72,153,0.15)] group cursor-default">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <MessageIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Conflict Resolution</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Navigate high-stakes friction. Learn de-escalation tactics, active listening, and giving constructive feedback.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-pink-50 text-pink-700 text-xs font-bold rounded-lg transition-colors group-hover:bg-pink-100">Diplomacy & Tact</span>
              </div>
            </div>
          </div>

          {/* Card 4: Executive Messaging (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-violet-600 to-rose-600 rounded-3xl p-8 border border-violet-500 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(139,92,246,0.3)] group relative overflow-hidden cursor-default">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12">
                <UsersIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Executive Messaging & Synthesis</h3>
              <p className="text-violet-100 font-medium mb-8 max-w-md">
                C-Suite executives don't have time for fluff. Learn the Minto Pyramid Principle, bottom-line-up-front (BLUF) frameworks, and how to condense complex data into powerful, 30-second elevator pitches.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["BLUF Framework", "Minto Pyramid", "Slide Design", "Pitching to Boards"].map((tag, i) => (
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
              <h4 className="text-xl font-black text-slate-900 mb-3">Aspiring Managers</h4>
              <p className="text-slate-600 font-medium text-sm">Transition from individual contributor to leader by learning how to align teams, run effective meetings, and communicate vision.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Tech Professionals</h4>
              <p className="text-slate-600 font-medium text-sm">Bridge the gap between code and business. Learn how to explain complex technical concepts to non-technical stakeholders.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Founders & Sales</h4>
              <p className="text-slate-600 font-medium text-sm">Master the pitch. Whether you are selling software to clients or raising capital from VCs, your delivery dictates your valuation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Your voice is your <br/> most valuable asset.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Communication tracks today and gain access to live cohort practice sessions, pitch teardowns, and expert feedback.</p>
          <Link href="/courses?category=Soft+Skills" className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-violet-600/20 hover:-translate-y-1 group">
            Browse Communication Courses 
            <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
          </Link>
        </div>
      </section>
      
    </main>
  );
}