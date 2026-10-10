import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 shrink-0">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-hover:translate-x-1">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

// --- Custom Minimalist Animated Vector (Business Dashboard) ---
const MinimalistBusinessSVG = () => (
  <div className="relative w-48 h-48 flex items-center justify-center">
    {/* Soft glowing background element */}
    <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl"></div>

    {/* Clean, thick-lined vector artwork */}
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-32 h-32 relative z-10 transition-transform hover:scale-105 duration-500">
      
      {/* Base / Desk Line */}
      <path d="M 6 56 L 58 56" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
      
      {/* Monitor / Dashboard Frame */}
      <rect x="8" y="12" width="48" height="32" rx="4" fill="white" stroke="#1e293b" strokeWidth="4" />
      
      {/* Monitor Stand */}
      <path d="M 28 44 L 28 56 M 36 44 L 36 56" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
      <path d="M 22 56 L 42 56" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />

      {/* Internal Grid Lines */}
      <line x1="8" y1="32" x2="56" y2="32" stroke="#f1f5f9" strokeWidth="2" />
      <line x1="8" y1="22" x2="56" y2="22" stroke="#f1f5f9" strokeWidth="2" />

      {/* Chart Bars - Animated */}
      <rect x="16" y="32" width="6" height="12" rx="1" fill="#93c5fd" className="animate-[pulse_2s_ease-in-out_infinite]" />
      <rect x="29" y="24" width="6" height="20" rx="1" fill="#60a5fa" className="animate-[pulse_3s_ease-in-out_infinite]" />
      <rect x="42" y="16" width="6" height="28" rx="1" fill="#3b82f6" className="animate-[pulse_4s_ease-in-out_infinite]" />

      {/* Floating Accents (Notifications / Activity) */}
      <circle cx="54" cy="8" r="3" fill="#10b981" className="animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />
      <circle cx="10" cy="6" r="2" fill="#f59e0b" />
    </svg>
  </div>
);

export default function BusinessSection() {
  return (
    <section className="bg-slate-50 py-24 border-t-2 border-slate-100 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-8 flex flex-col md:flex-row-reverse items-center gap-16 relative">
        
        {/* ========================================= */}
        {/* RIGHT: Minimalist VBR-Style Card          */}
        {/* ========================================= */}
        <div className="flex-1 w-full flex justify-center md:justify-end">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden hover:-translate-y-2 transition-transform duration-500">
            
            {/* Top Graphic Area */}
            <div className="h-64 bg-slate-50 relative flex items-center justify-center">
               {/* Top Right Pill Badge */}
               <div className="absolute top-5 right-5 bg-indigo-100 text-indigo-700 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                 Enterprise
               </div>
               
               {/* Custom SVG Dashboard Icon */}
               <MinimalistBusinessSVG />
            </div>
            
            {/* Bottom Text Area */}
            <div className="p-8 text-center bg-white border-t border-slate-100/50">
               <h4 className="text-xl font-black text-slate-900 mb-1">Team Analytics</h4>
               <p className="text-sm font-medium text-slate-500">Track cohort progress and ROI in real-time.</p>
            </div>
            
          </div>
        </div>

        {/* ========================================= */}
        {/* LEFT: Content & Enhanced Bullet Points    */}
        {/* ========================================= */}
        <div className="flex-1 space-y-8 text-center md:text-left relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Vidhyora <span className="text-blue-600">Business</span>
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Upskill your entire team with unlimited access to top-rated technology courses. Get detailed analytics, custom learning paths, and enterprise-grade security.
            </p>
          </div>

          {/* Consistent Bullet Points */}
          <div className="space-y-4 text-left inline-block md:block">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <CheckCircleIcon />
              </div>
              <p className="text-slate-800 font-bold">Custom learning paths for different roles.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <CheckCircleIcon />
              </div>
              <p className="text-slate-800 font-bold">Real-time team analytics and reporting.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <CheckCircleIcon />
              </div>
              <p className="text-slate-800 font-bold">Enterprise-grade security and SSO support.</p>
            </div>
          </div>

          <div className="pt-2">
            <Link 
              href="/corporate-training"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white text-lg font-black rounded-xl hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-600/20 group"
            >
              Get Vidhyora for your team
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        
      </div>
    </section>
  );
}