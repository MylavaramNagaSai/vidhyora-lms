"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const PresentationIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M2 3h20"></path><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"></path><path d="m7 21 5-5 5 5"></path></svg>);
const LightbulbIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>);
const TargetIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>);
const TrendingUpIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-amber-500 shrink-0 mt-0.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const FlameIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>);

export default function TrainTheTrainerPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-amber-200 overflow-hidden font-sans">
      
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

      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden bg-slate-950">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-amber-600/20 blur-[150px] pointer-events-none rounded-full animate-blob mix-blend-screen"></div>
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-orange-600/20 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-screen" style={{animationDelay: '-10s'}}></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></div>
              Master Educator Cohort
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
              Train the <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Trainer.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 font-medium mb-10 max-w-xl leading-relaxed">
              Transition from an expert in your field to a master educator. Learn how to design high-impact curriculums, captivate audiences, and facilitate corporate workshops.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <Link href="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-[0_10px_30px_-10px_rgba(245,158,11,0.5)] hover:shadow-[0_15px_40px_-10px_rgba(245,158,11,0.7)] text-slate-950 rounded-2xl font-black text-lg transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">Apply for Certification <ArrowRightIcon /></span>
                <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
              </Link>
            </div>
          </div>

          {/* Floating Hero Card */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000 animate-in fade-in slide-in-from-right-12 duration-[1000ms] delay-200">
            <div className="bg-slate-900/50 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-2 group-hover:shadow-[0_40px_80px_-20px_rgba(245,158,11,0.2)] group-hover:border-white/20">
              
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-bl-full transition-transform duration-700 group-hover:scale-150"></div>
              
              <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mb-8 border border-amber-500/30 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                <FlameIcon />
              </div>
              
              <h3 className="text-2xl font-black text-white mb-6 relative z-10 tracking-tight">Program Focus</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Instructional Design Models (ADDIE)",
                  "Adult Learning Principles (Andragogy)",
                  "Audience Engagement & Retention",
                  "Handling Difficult Participants",
                  "Evaluating Training ROI (Kirkpatrick)"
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
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-amber-500">1M+</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Students Trained by Mentors</p>
          </div>
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-orange-500">58+</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Years Combined Experience</p>
          </div>
          <div className="text-center py-4 px-8 group">
            <h4 className="text-4xl font-black text-slate-900 tracking-tight transition-transform duration-500 group-hover:scale-110 group-hover:text-amber-500">100%</h4>
            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mt-2">Practical Facilitation</p>
          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM */}
      <section className="py-32 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Master the art of teaching.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Learn directly from Dr. K.P. Sharma and Kalyani P. This program decodes the psychological and structural frameworks required to run world-class training sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          
          {/* Card 1: Instructional Design (Large) */}
          <div className="md:col-span-2 bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)] group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-100 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-white text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 border border-slate-100">
                <PresentationIcon />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Instructional Design & Curriculum</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-lg text-lg">
                Great training is engineered, not improvised. Master the ADDIE model to analyze needs, design structured content, develop materials, and evaluate success. Learn how to break complex topics into digestible frameworks.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                {["ADDIE Model", "Content Structuring", "Module Creation", "Visual Aids"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Audience Engagement (Small, Dark) */}
          <div className="bg-slate-900 rounded-[2.5rem] p-10 border border-slate-800 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.3)] group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange-900/40 blur-3xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-slate-800 text-orange-400 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 transition-transform duration-500 group-hover:-translate-y-2">
                <LightbulbIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">Audience Engagement</h3>
              <p className="text-slate-400 font-medium mb-6">
                Keep any room actively listening. Learn storytelling, icebreakers, and techniques to maintain high energy over multi-day sessions.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-4 py-2 bg-slate-800 border border-slate-700 text-orange-400 text-xs font-bold rounded-xl">Andragogy</span>
              </div>
            </div>
          </div>

          {/* Card 3: Group Dynamics (Small) */}
          <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-200 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)] group relative overflow-hidden">
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-14 h-14 bg-white text-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-500 group-hover:scale-110 border border-slate-100">
                <TargetIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Group Dynamics</h3>
              <p className="text-slate-600 font-medium mb-6">
                Learn how to read the room, handle difficult participants constructively, and foster an environment of psychological safety.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="inline-block px-4 py-2 bg-white border border-slate-200 text-amber-700 text-xs font-bold rounded-xl shadow-sm">Facilitation</span>
              </div>
            </div>
          </div>

          {/* Card 4: Corporate ROI (Large, Gradient) */}
          <div className="md:col-span-2 bg-gradient-to-br from-orange-500 to-amber-500 rounded-[2.5rem] p-10 border border-orange-400 transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.4)] group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150 pointer-events-none"></div>
            <div className="relative z-10 h-full flex flex-col text-slate-950">
              <div className="w-14 h-14 bg-white/30 backdrop-blur-md text-slate-950 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-12 border border-white/40">
                <TrendingUpIcon />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Evaluating Training ROI</h3>
              <p className="font-medium mb-8 max-w-lg text-lg opacity-90">
                Corporations don't pay for speeches; they pay for behavioral change. Master the Kirkpatrick Model to measure learning outcomes, behavior shifts, and the actual financial ROI of your training programs.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                {["Kirkpatrick Model", "Behavioral Shift", "Assessments", "Corporate Pitching"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-black/10 backdrop-blur-md border border-white/20 text-slate-950 text-xs font-bold rounded-xl">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="bg-slate-900 py-32 border-t border-slate-800 relative overflow-hidden text-center group">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-600/20 blur-[150px] rounded-full pointer-events-none transform transition-transform duration-1000 group-hover:scale-125"></div>
        
        <div className="max-w-[800px] mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Ready to ignite brilliance?</h2>
          <p className="text-slate-400 font-medium text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Take the leap from practitioner to Master Educator. Apply now to secure your spot in our next Train the Trainer cohort.
          </p>
          
          <Link href="/signup" className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 px-12 py-6 rounded-2xl font-black text-xl transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] hover:-translate-y-2 hover:scale-105 group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">Submit Application <ArrowRightIcon /></span>
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
          </Link>
        </div>
      </section>

    </main>
  );
}