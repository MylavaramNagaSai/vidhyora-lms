"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-teal-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const ZapIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>);
const LayoutIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>);

export default function TeamworkPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-teal-200">
      
      {/* 1. HERO SECTION (With Floating Physics & Depth) */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-teal-500/10 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000"></div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border-teal-200 border text-teal-700 font-black text-[10px] tracking-widest uppercase mb-6 hover:scale-105 transition-transform cursor-default">
              Module 03 • Soft Skills
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Teamwork & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500">Time Management.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Maximize output without burning out. Master collaborative frameworks, deep work habits, async communication, and the art of effective delegation to scale your team's velocity.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Soft+Skills" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 shadow-teal-600/20 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-600/30 group">
                Explore Productivity Courses 
                <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 20+ hours of workflow mastery</p>
            </div>
          </div>

          {/* Floating Hero Card with Physics Hover */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 relative overflow-hidden transition-all duration-700 ease-out transform group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(20,184,166,0.15)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-100 to-transparent opacity-50 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-125"></div>
              
              {/* Bouncing Icon */}
              <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-8 border border-teal-100 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <ClockIcon />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Deep Work & Focus Management",
                  "Async Communication Systems",
                  "Delegation & Capacity Planning",
                  "Agile Workflows & Scrum Basics",
                  "Meeting Reduction & Optimization"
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-600/10 blur-[100px] rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">+40%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Team Velocity</p>
              <p className="text-slate-500 text-xs mt-3">Average output increase by eliminating context switching and bottlenecks.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400 tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">20 Hrs</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Reclaimed Weekly</p>
              <p className="text-slate-500 text-xs mt-3">Time saved per employee by transitioning to asynchronous communication.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">-60%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Burnout Risk</p>
              <p className="text-slate-500 text-xs mt-3">Achieved through sustainable capacity planning and ruthless prioritization.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE (Heavy Physics) */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">The operating system <br/> for high output.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Busyness is not a badge of honor; it's a failure of prioritization. Learn the exact operating systems used by Silicon Valley's most efficient engineering and growth teams.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Time Management (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 hover:border-teal-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(20,184,166,0.15)] group overflow-hidden relative cursor-default">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150 group-hover:bg-teal-100"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <ClockIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Deep Work & Time Blocking</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Protect your most valuable asset: attention. Master time-blocking, the Eisenhower Matrix, Pomodoro variations, and how to structure your calendar to defend deep, uninterrupted flow states.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Calendar Audits", "Flow States", "Attention Diet", "Priority Matrices"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-colors group-hover:bg-teal-50 group-hover:text-teal-700">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Async Comms (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(56,189,248,0.2)] group relative overflow-hidden cursor-default">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-900/30 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-cyan-400 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                <ZapIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Async Collaboration</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Cancel your status meetings. Learn how to use Loom, Notion, and Slack protocols to communicate effectively without syncing schedules.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-cyan-950 border border-cyan-800 text-cyan-400 text-xs font-bold rounded-lg">Distributed Teams</span>
              </div>
            </div>
          </div>

          {/* Card 3: Delegation (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-blue-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)] group cursor-default">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <UsersIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Effective Delegation</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Stop being the bottleneck. Learn the Task Relevant Maturity model and how to hand off projects without losing quality control.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg transition-colors group-hover:bg-blue-100">Trust Frameworks</span>
              </div>
            </div>
          </div>

          {/* Card 4: Agile & Scrum (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-teal-600 to-blue-600 rounded-3xl p-8 border border-teal-500 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(20,184,166,0.3)] group relative overflow-hidden cursor-default">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <LayoutIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Agile Workflows & Velocity</h3>
              <p className="text-teal-50 font-medium mb-8 max-w-md">
                Bring engineering efficiency to any department. Understand the fundamentals of Scrum, Kanban boards, sprint planning, and retrospectives to rapidly increase cross-functional team velocity.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Sprint Planning", "Kanban Methodology", "Daily Standups", "Velocity Tracking"].map((tag, i) => (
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
          <h2 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Essential for modern operators.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Project Managers</h4>
              <p className="text-slate-600 font-medium text-sm">Streamline operations, identify critical paths, and unblock bottlenecks before they derail your quarterly OKRs.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Remote Teams</h4>
              <p className="text-slate-600 font-medium text-sm">Working from home shouldn't mean working all the time. Master boundaries and async communication for global collaboration.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Agency Owners</h4>
              <p className="text-slate-600 font-medium text-sm">Increase billable utilization, prevent scope creep, and ensure your creative teams have the uninterrupted time they need to deliver.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal-500/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Work smarter. <br/> Scale faster.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Teamwork & Productivity tracks today and gain access to Notion templates, workflow diagrams, and efficiency audits.</p>
          <Link href="/courses?category=Soft+Skills" className="inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-900 px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-teal-500/20 hover:-translate-y-1 group">
            Browse Productivity Courses 
            <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
          </Link>
        </div>
      </section>
      
    </main>
  );
}