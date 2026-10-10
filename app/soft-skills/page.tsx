"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const MicIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>);
const BriefcaseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const HeartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);

export default function SoftSkillsPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 overflow-hidden font-sans">
      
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
        .animate-blob { animation: blob-spin 25s linear infinite; }
      `}} />

      {/* 1. ELEGANT HERO SECTION (Light/Glassmorphic Theme) */}
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden bg-white border-b border-slate-200">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] pointer-events-none rounded-full animate-blob mix-blend-multiply"></div>
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-teal-500/10 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-multiply" style={{animationDelay: '-10s'}}></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              Career Acceleration Program
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] mb-6">
              Soft Skills & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Leadership.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Technical skills get you the interview. Soft skills get you the job—and the promotion. Master communication, emotional intelligence, and leadership with industry veterans.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <Link href="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_15px_40px_-10px_rgba(16,185,129,0.7)] text-white rounded-2xl font-black text-lg transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">Transform Your Career <ArrowRightIcon /></span>
                <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
              </Link>
            </div>
          </div>

          {/* Floating Hero Card */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000 animate-in fade-in slide-in-from-right-12 duration-[1000ms] delay-200">
            <div className="bg-white/80 backdrop-blur-2xl border border-white rounded-[2.5rem] p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-2 group-hover:shadow-[0_40px_80px_-20px_rgba(16,185,129,0.2)] group-hover:border-emerald-100">
              
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full transition-transform duration-700 group-hover:scale-150"></div>
              
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 border border-emerald-100 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                <UsersIcon />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10 tracking-tight">Core Outcomes</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Public Speaking & Confidence",
                  "Corporate Communication Etiquette",
                  "Mock Interviews with HR Veterans",
                  "Conflict Resolution & Team Building",
                  "Advanced Resume & LinkedIn Optimization"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 transform transition-all duration-500 hover:translate-x-2 text-slate-600 font-medium">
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
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-emerald-600">40+</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Years Mentorship Experience</p>
          </div>
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-teal-500">1:1</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Personalized HR Feedback</p>
          </div>
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-emerald-600">100%</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Live Interactive Sessions</p>
          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM */}
      <section className="py-32 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Build your professional edge.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Our curriculum is designed by corporate veterans who know exactly what Fortune 500 companies look for during interviews and promotional evaluations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          
          {/* Card 1: Interview Mastery (Large) */}
          <div className="md:col-span-2 bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.15)] group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-white text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 border border-slate-100">
                <BriefcaseIcon />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Interview Mastery & Placements</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-lg text-lg">
                Stop failing at the final HR round. Conduct rigorous mock interviews with Kalyani P (18+ years corporate HR). Learn to answer behavioral questions using the STAR method, negotiate salaries, and build ATS-friendly resumes.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                {["Mock Interviews", "Salary Negotiation", "Resume Building", "LinkedIn Optimization"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Public Speaking (Small, Dark) */}
          <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(20,184,166,0.3)] group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-teal-900/40 blur-3xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-slate-800 text-teal-400 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 transition-transform duration-500 group-hover:-translate-y-2">
                <MicIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">Public Speaking</h3>
              <p className="text-slate-400 font-medium mb-6">
                Overcome stage fright. Learn voice modulation, body language, and storytelling techniques from Dr. K.P. Sharma.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-4 py-2 bg-slate-800 border border-slate-700 text-teal-400 text-xs font-bold rounded-xl">Presentation Skills</span>
              </div>
            </div>
          </div>

          {/* Card 3: Emotional Intelligence (Small) */}
          <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.15)] group relative overflow-hidden">
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-white text-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 border border-slate-100">
                <HeartIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Emotional Intelligence</h3>
              <p className="text-slate-600 font-medium mb-6">
                Develop a high EQ. Learn empathy, active listening, and how to navigate office politics and difficult conversations.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="inline-block px-4 py-2 bg-white border border-slate-200 text-emerald-700 text-xs font-bold rounded-xl shadow-sm">Active Listening</span>
              </div>
            </div>
          </div>

          {/* Card 4: Corporate Leadership (Large, Gradient) */}
          <div className="md:col-span-2 bg-gradient-to-br from-teal-600 to-emerald-600 rounded-[2.5rem] p-10 border border-teal-500 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.4)] group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150 pointer-events-none"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md text-white rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12 border border-white/30">
                <UsersIcon />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Corporate Leadership</h3>
              <p className="text-teal-50 font-medium mb-8 max-w-lg text-lg">
                Transition from an individual contributor to a respected leader. Master the art of delegating tasks, resolving team conflicts, running effective meetings, and inspiring your peers.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                {["Conflict Resolution", "Team Management", "Meeting Etiquette", "Delegation"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-black/20 backdrop-blur-md border border-white/20 text-white text-xs font-bold rounded-xl">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="bg-slate-900 py-32 border-t border-slate-800 relative overflow-hidden text-center group">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-600/20 blur-[150px] rounded-full pointer-events-none transform transition-transform duration-1000 group-hover:scale-125"></div>
        
        <div className="max-w-[800px] mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Ready to lead the room?</h2>
          <p className="text-slate-400 font-medium text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Don't let poor communication hold back your career. Apply now to secure your spot in our upcoming Soft Skills & Leadership cohort.
          </p>
          
          <Link href="/signup" className="inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)] hover:-translate-y-2 hover:scale-105 group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">Submit Application <ArrowRightIcon /></span>
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
          </Link>
        </div>
      </section>

    </main>
  );
}