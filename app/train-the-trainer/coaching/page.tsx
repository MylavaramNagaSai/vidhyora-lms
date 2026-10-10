"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const MessageHeartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path><path d="M11 14.5c0-1.5 2-2.5 2-2.5s2 1 2 2.5a2 2 0 0 1-4 0z"></path></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-rose-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const TargetIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>);
const EarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M15 15.5c0 1.93-1.57 3.5-3.5 3.5s-3.5-1.57-3.5-3.5V8.5c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5"></path><path d="M12 2v20"></path><path d="M7.5 10c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5"></path></svg>);
const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>);

export default function CoachingPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-rose-200">
      
      {/* 1. HERO SECTION (With Floating Physics & Depth) */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-rose-600/5 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000"></div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-pink-500/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border-rose-200 border text-rose-700 font-black text-[10px] tracking-widest uppercase mb-6 hover:scale-105 transition-transform cursor-default">
              Module 03 • Train the Trainer
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Coaching & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">Constructive Feedback.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Leadership is a 1-on-1 sport. Learn how to diagnose performance gaps, deliver Radical Candor, and structure coaching conversations that turn average employees into top performers.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Train+the+Trainer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-rose-600 hover:bg-rose-700 shadow-rose-600/20 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-600/30 group">
                Explore Coaching Courses 
                <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 25+ hours of mentorship tactics</p>
            </div>
          </div>

          {/* Floating Hero Card with Physics Hover */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 relative overflow-hidden transition-all duration-700 ease-out transform group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(225,29,72,0.15)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-rose-100 to-transparent opacity-50 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-125"></div>
              
              {/* Bouncing Icon */}
              <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-8 border border-rose-100 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <MessageHeartIcon />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "The GROW Coaching Model",
                  "Radical Candor & Feedback Loops",
                  "Active Listening & Tactical Empathy",
                  "Navigating Defensive Reactions",
                  "Structuring High-Value 1-on-1s"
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600/10 blur-[100px] rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">65%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Engagement Lift</p>
              <p className="text-slate-500 text-xs mt-3">Employees who receive consistent, structured coaching are dramatically more engaged.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-400 tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">3x</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Promotion Rate</p>
              <p className="text-slate-500 text-xs mt-3">Teams led by trained coaches promote talent internally three times faster.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">Zero</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Defensive Reactions</p>
              <p className="text-slate-500 text-xs mt-3">Master the delivery of critical feedback without triggering the amygdala.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE (Heavy Physics) */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Unlocking potential.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            The best managers don't give the answers; they ask the right questions. We deconstruct the psychology of mentorship so you can build deeply trusting, high-performance relationships.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: The GROW Model (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 hover:border-rose-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(225,29,72,0.15)] group overflow-hidden relative cursor-default">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150 group-hover:bg-rose-100"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <TargetIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">The GROW Coaching Model</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Stop solving your team's problems for them. Master the GROW framework (Goal, Reality, Options, Will) to guide individuals to their own realizations and build autonomous problem-solvers.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Goal Setting", "Reality Checking", "Option Generation", "Will & Commitment"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-colors group-hover:bg-rose-50 group-hover:text-rose-700">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Radical Candor (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(236,72,153,0.2)] group relative overflow-hidden cursor-default">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-900/30 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-pink-400 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                <MessageHeartIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Radical Candor</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Learn how to Care Personally while Challenging Directly. Eradicate "ruinous empathy" and toxic aggression from your feedback.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-pink-950 border border-pink-800 text-pink-400 text-xs font-bold rounded-lg">Constructive Truth</span>
              </div>
            </div>
          </div>

          {/* Card 3: Active Listening (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-orange-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.15)] group cursor-default">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <EarIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Tactical Empathy</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Most people listen to reply, not to understand. Master mirroring, labeling, and calibrated questions.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-lg transition-colors group-hover:bg-orange-100">Active Listening</span>
              </div>
            </div>
          </div>

          {/* Card 4: 1-on-1 Architecture (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-rose-600 to-pink-600 rounded-3xl p-8 border border-rose-500 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(225,29,72,0.3)] group relative overflow-hidden cursor-default">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <CalendarIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">1-on-1 Architecture</h3>
              <p className="text-rose-50 font-medium mb-8 max-w-md">
                1-on-1s are not status updates. Learn how to structure weekly check-ins that focus on career trajectory, emotional well-being, and removing blockers, creating intense loyalty and alignment.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Agenda Design", "Career Mapping", "Blocker Removal", "Psychological Safety"].map((tag, i) => (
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
          <h2 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Essential for modern leaders.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Line Managers</h4>
              <p className="text-slate-600 font-medium text-sm">Stop doing the work for your team. Learn how to coach them to solve their own problems and increase departmental output.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">HR Professionals</h4>
              <p className="text-slate-600 font-medium text-sm">Standardize feedback culture across your organization. Train managers on how to navigate difficult performance reviews seamlessly.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Senior Leaders</h4>
              <p className="text-slate-600 font-medium text-sm">You are only as good as the leaders you develop. Master the executive coaching frameworks used to groom future C-Suite talent.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Don't just manage. <br/> Mentor.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Coaching & Feedback tracks today and gain access to proven 1-on-1 templates, feedback frameworks, and situational role-plays.</p>
          <Link href="/courses?category=Train+the+Trainer" className="inline-flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-rose-600/20 hover:-translate-y-1 group">
            Browse Coaching Courses 
            <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
          </Link>
        </div>
      </section>
      
    </main>
  );
}