"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium Tech Icons ---
const CpuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-cyan-400">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
    <rect x="9" y="9" width="6" height="6"></rect>
    <line x1="9" y1="1" x2="9" y2="4"></line>
    <line x1="15" y1="1" x2="15" y2="4"></line>
    <line x1="9" y1="20" x2="9" y2="23"></line>
    <line x1="15" y1="20" x2="15" y2="23"></line>
    <line x1="20" y1="9" x2="23" y2="9"></line>
    <line x1="20" y1="14" x2="23" y2="14"></line>
    <line x1="1" y1="9" x2="4" y2="9"></line>
    <line x1="1" y1="14" x2="4" y2="14"></line>
  </svg>
);

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export default function CraftingInProgressPage() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden selection:bg-blue-500/30">
      
      {/* --- Ambient Background Glow --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* --- Main Content Container --- */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-1000">
        
        {/* Animated Data Core Icon */}
        <div className="relative w-32 h-32 mb-10 flex items-center justify-center">
          {/* Outer Spinning Ring */}
          <div className="absolute inset-0 border-t-2 border-l-2 border-blue-500/30 rounded-full animate-[spin_3s_linear_infinite]"></div>
          {/* Inner Reverse Spinning Ring */}
          <div className="absolute inset-2 border-b-2 border-r-2 border-cyan-400/30 rounded-full animate-[spin_4s_linear_infinite_reverse]"></div>
          {/* Center Glowing Box */}
          <div className="bg-slate-900 border border-slate-800 w-20 h-20 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <div className="animate-pulse">
              <CpuIcon />
            </div>
          </div>
        </div>

        {/* Live Status Badge */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-blue-400 font-bold text-xs tracking-widest uppercase mb-8 shadow-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          Curriculum Crafting in Progress
        </div>

        {/* Typography */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-6">
          Architecting <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Mastery.</span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl font-medium mb-12 leading-relaxed max-w-xl">
          Our AI engineers and curriculum designers are currently building the lab environments, datasets, and syllabus for this Applied RAG module. Check back shortly.
        </p>

        {/* Return Action */}
        <Link 
          href="/" 
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-slate-100 text-slate-900 rounded-2xl font-black text-sm transition-all shadow-xl shadow-white/5 hover:-translate-y-1"
        >
          <ArrowLeftIcon /> Return to Homepage
        </Link>

      </div>

      {/* --- Tech Grid Overlay --- */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
        }}
      ></div>
      
    </main>
  );
}