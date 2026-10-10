"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const VideoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 mb-5 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300">
    <polygon points="23 7 16 12 23 17 23 7"></polygon>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 mb-5 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const MessageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500 mb-5 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500 mb-5 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

export default function AboutSection() {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* ========================================= */}
        {/* LEFT COLUMN: Story & Mission              */}
        {/* ========================================= */}
        <div className="flex-1 space-y-8">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-200/50 border border-slate-300/50 rounded-full text-slate-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
              <InfoIcon />
              About Vidhyora
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Democratizing <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Elite Tech & Leadership
              </span> Education.
            </h2>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
              Vidhyora was founded with a single mission: to bridge the gap between academic theory and industry reality. We noticed that traditional recorded courses lacked accountability, while standard bootcamps were too expensive.
            </p>
            <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
              By combining live Zoom cohorts, rigorous assessments, and a thriving invite-only community, we ensure that every student who joins Vidhyora graduates with the exact skills top companies are looking for.
            </p>
          </div>

          <div className="pt-4">
            <Link 
              href="/about" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-slate-900/10 group"
            >
              Read Our Full Story
            </Link>
          </div>
        </div>

        {/* ========================================= */}
        {/* RIGHT COLUMN: Elevated Stat Grid          */}
        {/* ========================================= */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          
          {/* Card 1: 100% */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="relative z-10 flex flex-col h-full justify-end">
              <VideoIcon />
              <p className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-500 to-indigo-600 mb-2 leading-none">
                100%
              </p>
              <p className="text-sm font-bold text-slate-900">
                Live & Interactive
              </p>
            </div>
          </div>

          {/* Card 2: 52 */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="relative z-10 flex flex-col h-full justify-end">
              <CalendarIcon />
              <p className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-teal-500 mb-2 leading-none">
                52
              </p>
              <p className="text-sm font-bold text-slate-900">
                Free Sunday Classes
              </p>
            </div>
          </div>

          {/* Card 3: 24/7 */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-orange-200 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="relative z-10 flex flex-col h-full justify-end">
              <MessageIcon />
              <p className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-orange-400 to-red-500 mb-2 leading-none">
                24/7
              </p>
              <p className="text-sm font-bold text-slate-900">
                Community Access
              </p>
            </div>
          </div>

          {/* Card 4: Top 1% */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-purple-200 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="relative z-10 flex flex-col h-full justify-end">
              <StarIcon />
              <p className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-500 to-fuchsia-500 mb-2 leading-none">
                Top 1%
              </p>
              <p className="text-sm font-bold text-slate-900">
                Industry Instructors
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}