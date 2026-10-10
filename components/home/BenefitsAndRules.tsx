"use client";
import React from 'react';

// --- Premium Icons ---
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 shrink-0 mt-0.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M9 12l2 2 4-4"></path>
  </svg>
);

export default function BenefitsAndRules() {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Background Subtle Gradient Blobs (Consistency with ValueProp) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* ========================================= */}
        {/* LEFT COLUMN: How You Benefit              */}
        {/* ========================================= */}
        <div className="space-y-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-4 shadow-sm">
              The Vidhyora Advantage
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              How You Benefit <br className="hidden lg:block"/> By Joining
            </h2>
          </div>

          <div className="space-y-8">
            {/* Benefit 1 */}
            <div className="flex gap-5 group">
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-20 blur-lg rounded-full group-hover:scale-125 transition-transform duration-500"></div>
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:rotate-3 transition-transform duration-300">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">Flexible Syllabus Duration (21 / 30 / 60 Days)</h3>
                <p className="text-slate-500 font-medium mt-2 leading-relaxed">Choose between short 21-day sprints, 30-day deep dives, or 60-day placement-guaranteed bootcamps.</p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="flex gap-5 group">
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-600 opacity-20 blur-lg rounded-full group-hover:scale-125 transition-transform duration-500"></div>
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:rotate-3 transition-transform duration-300">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">52 Sundays Free Masterclasses</h3>
                <p className="text-slate-500 font-medium mt-2 leading-relaxed">Never stop learning. Get 1 full year of continuous live Sunday upgrade sessions included completely free.</p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="flex gap-5 group">
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 opacity-20 blur-lg rounded-full group-hover:scale-125 transition-transform duration-500"></div>
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:rotate-3 transition-transform duration-300">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 group-hover:text-purple-600 transition-colors">Automated Certificate & Placement Track</h3>
                <p className="text-slate-500 font-medium mt-2 leading-relaxed">Pass checkpoint exams inside the LMS to automatically generate verifiable certificates and unlock corporate hiring pools.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================= */}
        {/* RIGHT COLUMN: Anti-Piracy Rules Card      */}
        {/* ========================================= */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative group hover:border-red-200 transition-colors duration-300">
          
          {/* Subtle Card Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-3xl rounded-full pointer-events-none"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-100 rounded-lg text-red-600 text-[10px] font-black uppercase tracking-wider mb-6 shadow-sm">
              <LockIcon />
              Platform Security & Content Trust
            </div>
            
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-tight">
              Strict Content <br/> Protection Rules
            </h3>
            
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              To safeguard instructor intellectual property and protect our premium learning community, Vidhyora enforces active security measures across all LMS accounts:
            </p>

            <ul className="space-y-5 mb-10">
              <li className="flex items-start gap-3.5 text-sm font-bold text-slate-700">
                <ShieldCheckIcon /> Encrypted Watermarked Video Streams
              </li>
              <li className="flex items-start gap-3.5 text-sm font-bold text-slate-700">
                <ShieldCheckIcon /> Zero Account Sharing Policy (Single Device Concurrent Lock)
              </li>
              <li className="flex items-start gap-3.5 text-sm font-bold text-slate-700">
                <ShieldCheckIcon /> Direct Checkpoint Exam Authentication
              </li>
              <li className="flex items-start gap-3.5 text-sm font-bold text-slate-700">
                <ShieldCheckIcon /> Instant Ban for Attempted Screen Recording
              </li>
            </ul>

            {/* Legal Notice Box */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-xs font-medium text-slate-500 leading-relaxed">
              <span className="font-black text-slate-900 mr-1">Notice:</span> 
              By creating an account, you agree to our strict content protection guidelines and invite-only community terms.
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}