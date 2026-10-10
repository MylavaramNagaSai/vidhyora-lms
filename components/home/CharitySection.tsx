"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-emerald-500">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 mb-4 opacity-80 group-hover:scale-110 transition-transform">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-teal-500 mb-4 opacity-80 group-hover:scale-110 transition-transform">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 mb-4 opacity-80 group-hover:scale-110 transition-transform">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

export default function CharitySection() {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-600/5 blur-[120px] rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* ========================================= */}
        {/* LEFT COLUMN: Mission Content              */}
        {/* ========================================= */}
        <div className="space-y-8">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
              <HeartIcon />
              Vidhyora Care Initiative
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Learning That Empowers. <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">
                Education That Gives Back.
              </span>
            </h2>
          </div>

          <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
            10% of every course enrollment directly funds technology education, laptops, and internet access for underprivileged students across rural regions. Join us in making tech literacy accessible to all.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link 
              href="/charity" 
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2"
            >
              Donate / Support Cause
            </Link>
            <Link 
              href="/charity" 
              className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:border-emerald-500 hover:text-emerald-600 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Transparency Report <ExternalLinkIcon />
            </Link>
          </div>
        </div>

        {/* ========================================= */}
        {/* RIGHT COLUMN: Elevated Stat Cards         */}
        {/* ========================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          
          {/* Stat 1: Spans full width on small screens */}
          <div className="sm:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group relative overflow-hidden flex flex-col items-center justify-center text-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full pointer-events-none"></div>
            <ShieldIcon />
            <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-500 to-teal-600 mb-2">
              100%
            </p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
              Transparent Funding
            </p>
          </div>

          {/* Stat 2 */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-teal-200 transition-all duration-300 group relative overflow-hidden flex flex-col items-center justify-center text-center">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 blur-2xl rounded-full pointer-events-none"></div>
            <CalendarIcon />
            <p className="text-4xl font-black text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
              52<span className="text-2xl text-slate-400">/yr</span>
            </p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
              Free Sunday Classes
            </p>
          </div>

          {/* Stat 3 */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group relative overflow-hidden flex flex-col items-center justify-center text-center">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-2xl rounded-full pointer-events-none"></div>
            <UsersIcon />
            <p className="text-4xl font-black text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
              50+
            </p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
              Partner Schools
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}