"use client";
import React from 'react';

// --- Premium SVG Check Icon for the details list ---
const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 shrink-0 mt-0.5">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default function ValueProp() {
  
  const valueProps = [
    {
      title: "Learn from Industry Experts",
      desc: "Our courses are built and taught by top-tier professionals with real-world experience in AI, Marketing, and Tech.",
      gradient: "from-blue-500 to-indigo-600",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      details: ["Certified Instructors", "Live Mentorship & Q&A"]
    },
    {
      title: "Go at Your Own Pace",
      desc: "Enjoy lifetime access to courses on Vidhyora. Learn on your own schedule, anywhere, across all your devices.",
      gradient: "from-slate-800 to-slate-950",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      details: ["Lifetime Content Access", "Mobile & Web Sync"]
    },
    {
      title: "Real-World Projects",
      desc: "Don't just watch videos. Build production-ready applications and portfolios that get you hired immediately.",
      gradient: "from-orange-400 to-rose-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
        </svg>
      ),
      details: ["Portfolio Ready Assets", "Peer Code Reviews"]
    },
    {
      title: "Get Certified",
      desc: "Earn recognized certificates upon completion to showcase your mastery to employers and upgrade your resume.",
      gradient: "from-emerald-400 to-teal-600",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      details: ["1-Click LinkedIn Share", "Verifiable ID Link"]
    }
  ];

  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none transform translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-4 shadow-sm">
            The Vidhyora Advantage
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Why learn with Vidhyora?
          </h2>
        </div>

        {/* 4-Column Grid for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {valueProps.map((prop, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-2xl hover:border-blue-200 hover:-translate-y-2 transition-all duration-300 flex flex-col group"
            >
              
              {/* Animated Floating Icon Container */}
              <div className="mb-8 relative">
                {/* Glow effect behind icon */}
                <div className={`absolute inset-0 bg-gradient-to-br ${prop.gradient} opacity-20 blur-xl rounded-full scale-150 group-hover:scale-175 transition-transform duration-500`}></div>
                
                {/* Actual Icon Background */}
                <div className={`relative h-20 w-20 bg-gradient-to-br ${prop.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-3 transition-transform duration-300`}>
                  {prop.icon}
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                {prop.title}
              </h3>
              <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8 flex-1">
                {prop.desc}
              </p>

              {/* Enhanced Details Checklist */}
              <div className="pt-5 border-t border-slate-100 space-y-3">
                {prop.details.map((detail, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs font-bold text-slate-700">
                    <CheckCircleIcon />
                    {detail}
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}