"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const VideoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>);
const SparklesIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 3v18"></path><path d="M3 12h18"></path><path d="m8.5 8.5 7 7"></path><path d="m15.5 8.5-7 7"></path></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);

export default function MasteryInAILiveCohorts() {

  const upcomingClasses = [
    {
      id: "cohort-01",
      title: "Generative AI & Prompt Engineering Bootcamp",
      description: "Master the art of prompting for GPT-4, Claude, and Midjourney. Learn to automate daily workflows and build custom GPTs from scratch.",
      date: "October 15, 2026",
      time: "06:00 PM - 08:00 PM IST",
      duration: "4 Weeks",
      instructor: "Dr. K. P. Sharma",
      tags: ["Prompting", "GPT-4", "Automation"],
      status: "Filling Fast",
      seatsLeft: "5 Seats Left",
      statusColor: "text-orange-600 bg-orange-100 border-orange-200",
      accent: "from-orange-500 to-amber-500",
      glow: "hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.15)]"
    },
    {
      id: "cohort-02",
      title: "Applied RAG & Vector Databases Masterclass",
      description: "Dive deep into Retrieval-Augmented Generation. Build enterprise-grade chat applications using LangChain, Pinecone, and OpenAI embeddings.",
      date: "November 02, 2026",
      time: "07:30 PM - 09:30 PM IST",
      duration: "6 Weeks",
      instructor: "Kalyani P",
      tags: ["Vector DBs", "LangChain", "Python"],
      status: "Enrolling",
      seatsLeft: "12 Seats Left",
      statusColor: "text-emerald-600 bg-emerald-100 border-emerald-200",
      accent: "from-emerald-500 to-teal-500",
      glow: "hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.15)]"
    },
    {
      id: "cohort-03",
      title: "Autonomous AI Agents & Workflows",
      description: "Learn to deploy autonomous agents that can browse the web, write code, and execute multi-step business workflows without human intervention.",
      date: "November 20, 2026",
      time: "06:00 PM - 08:00 PM IST",
      duration: "4 Weeks",
      instructor: "Dr. K. P. Sharma",
      tags: ["AutoGPT", "Zapier", "API Integration"],
      status: "Upcoming",
      seatsLeft: "Registration Opens Soon",
      statusColor: "text-blue-600 bg-blue-100 border-blue-200",
      accent: "from-blue-500 to-indigo-500",
      glow: "hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)]"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200 overflow-hidden font-sans">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blob-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        .animate-blob { animation: blob-spin 25s linear infinite; }
        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 200%; }
        }
      `}} />

      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-white border-b border-slate-200">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-[10%] w-[600px] h-[600px] bg-blue-600/10 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-multiply"></div>
        <div className="absolute top-1/2 right-[10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] pointer-events-none rounded-full animate-blob mix-blend-multiply" style={{animationDelay: '-10s'}}></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Live Masterclasses
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] mb-6">
            Mastery in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Generative AI.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed mb-10">
            Join our exclusive, live interactive Zoom cohorts. Master Prompt Engineering, Applied RAG, and AI Workflows directly from industry veterans.
          </p>

        </div>
      </section>

      {/* 2. UPCOMING LIVE CLASSES (Dynamic List) */}
      <section className="py-24 bg-slate-50 relative z-20">
        <div className="max-w-[1000px] mx-auto px-6">
          
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Upcoming Cohort Schedule</h2>
              <p className="text-slate-500 font-medium mt-1">Secure your seat in our next intensive live training batches.</p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-slate-400">
              <SparklesIcon/>
              <span className="text-sm font-bold uppercase tracking-widest">Limited Capacity</span>
            </div>
          </div>

          <div className="space-y-8">
            {upcomingClasses.map((cohort, idx) => (
              <div 
                key={cohort.id} 
                className={`bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 group relative overflow-hidden flex flex-col md:flex-row gap-8 ${cohort.glow}`}
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                
                {/* Accent Line Left */}
                <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${cohort.accent}`}></div>

                {/* Left Side: Date & Time Block */}
                <div className="w-full md:w-1/4 flex flex-col shrink-0 border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-6">
                  <div className={`inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest mb-6 shadow-sm border ${cohort.statusColor}`}>
                    {cohort.status}
                  </div>
                  
                  <div className="flex items-center gap-3 text-slate-900 mb-2">
                    <div className="text-blue-500"><CalendarIcon/></div>
                    <span className="font-black text-lg">{cohort.date}</span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-slate-500 mb-4">
                    <div className="text-slate-400"><ClockIcon/></div>
                    <span className="font-bold text-sm">{cohort.time}</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-500 mt-auto pt-4 md:pt-0">
                    <div className="text-slate-400"><VideoIcon/></div>
                    <span className="font-bold text-xs uppercase tracking-wider">Live via Zoom</span>
                  </div>
                </div>

                {/* Middle: Details & Tags */}
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {cohort.title}
                  </h3>
                  <p className="text-slate-600 font-medium leading-relaxed mb-6 text-[15px]">
                    {cohort.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {cohort.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600 text-[11px] font-bold rounded-lg uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Instructor & Action */}
                <div className="w-full md:w-[220px] shrink-0 flex flex-col justify-center items-center md:items-end text-center md:text-right border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-6">
                  
                  <div className="mb-6 flex flex-col items-center md:items-end">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <UsersIcon/>
                      <span className="text-xs font-bold uppercase tracking-widest">Lead Mentor</span>
                    </div>
                    <span className="font-black text-slate-900 text-lg">{cohort.instructor}</span>
                  </div>

                  <div className="w-full">
                    {/* Routes to your working /signup application page */}
                    <Link className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-600 text-white px-6 py-4 rounded-xl font-black text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-blue-600/20 hover:-translate-y-1 group/btn relative overflow-hidden" href="/signup">
                      <span className="relative z-10">Reserve Seat</span>
                      <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover/btn:animate-[sweep_1s_ease-in-out_forwards]"></div>
                    </Link>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-3 text-center">
                      {cohort.seatsLeft}
                    </p>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden text-center group">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none transform transition-transform duration-1000 group-hover:scale-125"></div>
        
        <div className="max-w-[800px] mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">Need a custom training plan?</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Are you an organization looking to train your entire workforce in Generative AI? We offer private, custom-tailored corporate cohorts.
          </p>
          
          <Link className="inline-flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-900 px-10 py-5 rounded-2xl font-black text-lg transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xl hover:-translate-y-1 group/btn relative overflow-hidden" href="/corporate-training">
            <span className="relative z-10 flex items-center gap-2">Explore Corporate Training <ArrowRightIcon/></span>
          </Link>
        </div>
      </section>

    </main>
  );
}