"use client";
import React from 'react';
import Image from 'next/image';

// --- Premium SVG Icons ---
const StarBadgeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

export default function InstructorSection() {
  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Background Subtle Gradient Blobs (Matching ValueProp style) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none transform translate-x-1/3 translate-y-1/3"></div>

      {/* Tighter max-width to keep the horizontal tiles compact and elegant */}
      <div className="max-w-[1050px] mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-4 shadow-sm">
            World-Class Faculty
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Meet Your Mentors
          </h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-lg mx-auto">
            Learn directly from industry veterans who bring decades of real-world corporate and academic excellence to every session.
          </p>
        </div>

        {/* Stacked Horizontal Layout (Text Left, Image Right) */}
        <div className="flex flex-col gap-10">
          
          {/* --- MENTOR 1: Dr. K.P. Sharma --- */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[500ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] hover:border-blue-200 group flex flex-col md:flex-row overflow-hidden relative">
            
            {/* Background Hover Flare */}
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-gradient-to-bl from-orange-400 to-amber-500 opacity-0 group-hover:opacity-10 blur-3xl rounded-full transition-opacity duration-700 pointer-events-none"></div>

            {/* Left Content Section */}
            <div className="p-8 md:p-12 flex flex-col justify-center flex-1 relative z-10">
              
              {/* Animated Floating Icon Container (Matching ValueProp) */}
              <div className="mb-6 relative self-start">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-500 opacity-20 blur-lg rounded-full scale-150 group-hover:scale-175 transition-transform duration-500"></div>
                <div className="relative h-12 w-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                  <StarBadgeIcon />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-[11px] font-black uppercase tracking-widest mb-4 shadow-sm border border-slate-200 self-start">
                Founder & Lead Trainer
              </div>
              
              {/* BIGGER FONT */}
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4 transition-colors duration-300 group-hover:text-blue-600">
                Dr. K. P. Sharma
              </h3>
              
              <div className="space-y-3 text-base text-slate-500 font-medium leading-relaxed mb-8">
                <p>
                  Distinguished Professor of English, Soft Skills Trainer, Motivational Speaker, Author, and Founder of Sharma Soft Skills.
                </p>
                <p>
                  With over 40 years of professional experience, he has successfully bridged the gap between academic knowledge and corporate readiness.
                </p>
              </div>

              {/* Stats Row */}
              <div className="pt-6 border-t border-slate-100 flex items-center gap-10">
                <div className="flex flex-col">
                  {/* BIGGER STATS */}
                  <span className="font-black text-slate-900 text-4xl tracking-tighter">1M+</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Students Trained</span>
                </div>
                <div className="w-px h-10 bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="font-black text-slate-900 text-4xl tracking-tighter">40+</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Years Experience</span>
                </div>
              </div>
            </div>

            {/* Right Image Section (Fixed width to keep card compact, object-contain for full image) */}
            <div className="w-full md:w-[380px] bg-slate-100 relative overflow-hidden border-l border-slate-100 shrink-0 min-h-[350px]">
              <Image 
                src="/sharma.jpeg" 
                alt="Dr. K. P. Sharma"
                fill
                className="object-contain transform transition-transform duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
              />
            </div>

          </div>

          {/* --- MENTOR 2: Kalyani P --- */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[500ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.15)] hover:border-indigo-200 group flex flex-col md:flex-row overflow-hidden relative">
            
            {/* Background Hover Flare */}
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-gradient-to-bl from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-10 blur-3xl rounded-full transition-opacity duration-700 pointer-events-none"></div>

            {/* Left Content Section */}
            <div className="p-8 md:p-12 flex flex-col justify-center flex-1 relative z-10">
              
              {/* Animated Floating Icon Container (Matching ValueProp) */}
              <div className="mb-6 relative self-start">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-20 blur-lg rounded-full scale-150 group-hover:scale-175 transition-transform duration-500"></div>
                <div className="relative h-12 w-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:-rotate-6 transition-transform duration-300">
                  <UsersIcon />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-[11px] font-black uppercase tracking-widest mb-4 shadow-sm border border-slate-200 self-start">
                Co-Founder & HR Pro
              </div>
              
              {/* BIGGER FONT */}
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4 transition-colors duration-300 group-hover:text-indigo-600">
                Kalyani P
              </h3>
              
              <div className="space-y-3 text-base text-slate-500 font-medium leading-relaxed mb-8">
                <p>
                  Highly experienced Certified Soft Skills Trainer, HR Professional, and MBA Faculty with over 18 years of corporate HR experience.
                </p>
                <p>
                  Recognized for her innovation with a "Best Employee" award, she has taught MBA students at Bangalore University and JNTU, mentoring thousands.
                </p>
              </div>

              {/* Stats Row */}
              <div className="pt-6 border-t border-slate-100 flex items-center gap-10">
                <div className="flex flex-col">
                  {/* BIGGER STATS */}
                  <span className="font-black text-slate-900 text-4xl tracking-tighter">20k+</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Alumni Mentored</span>
                </div>
                <div className="w-px h-10 bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="font-black text-slate-900 text-4xl tracking-tighter">18+</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Years Corporate HR</span>
                </div>
              </div>
            </div>

            {/* Right Image Section (Fixed width to keep card compact, object-contain for full image) */}
            <div className="w-full md:w-[380px] bg-slate-100 relative overflow-hidden border-l border-slate-100 shrink-0 min-h-[350px]">
              <Image 
                src="/kalyani.jpeg" 
                alt="Kalyani P"
                fill
                className="object-contain transform transition-transform duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}