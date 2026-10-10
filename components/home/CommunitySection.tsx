"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const UsersIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const ClockIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const ZapIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const VideoIcon = () => (
  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7"></polygon>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
  </svg>
);

export default function CommunitySection() {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transform -translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
        
        {/* ========================================= */}
        {/* LEFT COLUMN: Pitch and CTA                */}
        {/* ========================================= */}
        <div className="flex-1 space-y-8">
          
          <div>
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
              {/* Pulsing Status Dot */}
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Vidhyora Exclusive
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Join a thriving, <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                invite-only
              </span> learning community.
            </h2>
          </div>
          
          <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
            When you join a Vidhyora cohort, you aren't just buying a course. You are gaining lifetime access to a private network of ambitious learners, industry experts, and continuous live support.
          </p>

          <div className="pt-4">
            <Link 
              href="/signup" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-600/20 group"
            >
              Join the Community
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
        </div>

        {/* ========================================= */}
        {/* RIGHT COLUMN: Elevated Feature Cards      */}
        {/* ========================================= */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          
          {/* Card 1: Invite Only */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              <UsersIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">Invite-Only Access</h3>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">Gain exclusive entry to our private LMS platform to network with peers and collaborate on projects.</p>
          </div>

          {/* Card 2: 52 Sundays */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              <ClockIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">52 Sundays & Support</h3>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">Enjoy lifetime support and attend 52 weeks of free Sunday masterclasses to keep skills up-to-date.</p>
          </div>

          {/* Card 3: Wall of Wins */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-purple-200 transition-all duration-300 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              <ZapIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">Wall of Wins</h3>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">Watch real-time live actions of student successes, course completions, and checkpoint exam victories.</p>
          </div>

          {/* Card 4: Live Zoom */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-rose-200 transition-all duration-300 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-red-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
              <VideoIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">Live Zoom & Records</h3>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">Attend interactive live classes, and get instant access to the recording vault if you ever miss a session.</p>
          </div>

        </div>
      </div>
    </section>
  );
}