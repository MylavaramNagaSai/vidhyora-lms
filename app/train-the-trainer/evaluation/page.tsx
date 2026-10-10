"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const ClipboardCheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 14l2 2 4-4"></path></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-blue-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const TargetIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>);
const BarChartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>);
const SearchIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);

export default function EvaluationPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200">
      
      {/* 1. HERO SECTION (With Floating Physics & Depth) */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000"></div>
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-indigo-500/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border-blue-200 border text-blue-700 font-black text-[10px] tracking-widest uppercase mb-6 hover:scale-105 transition-transform cursor-default">
              Module 04 • Train the Trainer
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Needs Analysis & <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Evaluation.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Training without measurement is just entertainment. Learn how to conduct rigorous Training Needs Analyses (TNA) and prove the financial impact of your programs using enterprise evaluation frameworks.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Train+the+Trainer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 shadow-blue-600/20 text-white rounded-2xl font-black text-lg transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-600/30 group">
                Explore Evaluator Courses 
                <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 15+ hours of metrics & ROI analysis</p>
            </div>
          </div>

          {/* Floating Hero Card with Physics Hover */}
          <div className="w-full lg:w-[450px] shrink-0 group perspective-1000">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 relative overflow-hidden transition-all duration-700 ease-out transform group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(37,99,235,0.15)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100 to-transparent opacity-50 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-125"></div>
              
              {/* Bouncing Icon */}
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 border border-blue-100 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <ClipboardCheckIcon />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Training Needs Analysis (TNA)",
                  "The Kirkpatrick Evaluation Model",
                  "Designing Reliable Assessments",
                  "Calculating Training ROI",
                  "Bridging Skill vs. Will Gaps"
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[100px] rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">Level 4</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Business Impact</p>
              <p className="text-slate-500 text-xs mt-3">Move beyond "smile sheets" and learn to measure actual behavioral and financial changes.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">300%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Average ROI Proof</p>
              <p className="text-slate-500 text-xs mt-3">L&D departments that prove ROI secure exponentially larger corporate budgets.</p>
            </div>

            <div className="text-center md:px-8 py-4 group cursor-default">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2 transition-transform duration-500 group-hover:scale-110">Zero</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Wasted Budget</p>
              <p className="text-slate-500 text-xs mt-3">Stop training for the sake of training. Ensure every module aligns with KPIs.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE (Heavy Physics) */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Validate your impact.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            If a business metric doesn't improve, the training failed. Master the analytical side of L&D to diagnose true performance gaps and construct bulletproof cases for your curriculum.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Needs Analysis (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 hover:border-blue-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] group overflow-hidden relative cursor-default">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150 group-hover:bg-blue-100"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <SearchIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Training Needs Analysis (TNA)</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Is it a skill gap, or a motivation gap? Learn how to interview stakeholders, conduct competency mapping, and determine if training is actually the correct solution for a business problem.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Competency Mapping", "Stakeholder Interviews", "Skill vs. Will", "Gap Analysis"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg transition-colors group-hover:bg-blue-50 group-hover:text-blue-700">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Assessment Design (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.2)] group relative overflow-hidden cursor-default">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-900/30 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-indigo-400 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                <ClipboardCheckIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Assessment Design</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Stop writing predictable multiple-choice questions. Learn how to write valid, reliable assessments that test true comprehension.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-indigo-950 border border-indigo-800 text-indigo-400 text-xs font-bold rounded-lg">Psychometrics</span>
              </div>
            </div>
          </div>

          {/* Card 3: Kirkpatrick Model (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-cyan-300 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.15)] group cursor-default">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <TargetIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">The Kirkpatrick Model</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Master the gold standard of evaluation: Reaction, Learning, Behavior, and Results.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-cyan-50 text-cyan-700 text-xs font-bold rounded-lg transition-colors group-hover:bg-cyan-100">4 Levels of Evaluation</span>
              </div>
            </div>
          </div>

          {/* Card 4: Measuring ROI (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 border border-blue-500 shadow-sm transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.3)] group relative overflow-hidden cursor-default">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-150"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <BarChartIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Measuring Training ROI</h3>
              <p className="text-blue-50 font-medium mb-8 max-w-md">
                Learn how to isolate the effects of training from other market factors, calculate the financial return on learning investments, and present undeniable data to executive boards.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Financial Modeling", "Data Isolation", "Executive Dashboards", "KPI Alignment"].map((tag, i) => (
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
          <h2 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Essential for L&D leadership.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">L&D Directors</h4>
              <p className="text-slate-600 font-medium text-sm">Secure larger budgets by proving the direct correlation between your training programs and company revenue growth.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">Training Managers</h4>
              <p className="text-slate-600 font-medium text-sm">Stop accepting training requests blindly. Use Needs Analysis to push back on stakeholders when training isn't the real solution.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <h4 className="text-xl font-black text-slate-900 mb-3">HR Business Partners</h4>
              <p className="text-slate-600 font-medium text-sm">Diagnose team underperformance systematically and deploy targeted interventions that actually fix the root cause.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Stop guessing. <br/> Start measuring.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Evaluation tracks today and gain access to TNA interview scripts, ROI calculation templates, and assessment guides.</p>
          <Link href="/courses?category=Train+the+Trainer" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-blue-600/20 hover:-translate-y-1 group">
            Browse Evaluator Courses 
            <span className="group-hover:translate-x-1 transition-transform duration-300"><ArrowRightIcon /></span>
          </Link>
        </div>
      </section>
      
    </main>
  );
}