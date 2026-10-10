"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// --- Premium SVG Icons ---
const BuildingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 group-hover:text-blue-600 transition-colors">
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
    <path d="M10 6h4"></path>
    <path d="M10 10h4"></path>
    <path d="M10 14h4"></path>
    <path d="M10 18h4"></path>
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const PlayCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 group-hover:scale-110 transition-transform">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="10 8 16 12 10 16 10 8"></polygon>
  </svg>
);

export default function Hero() {
  // Image arrays perfectly split into two columns
  const col1 = ['/imgg1.jpeg', '/imgg2.jpeg', '/imgg3.jpeg'];
  const col2 = ['/imgg4.jpeg', '/imgg5.jpeg', '/imgg6.jpeg'];

  // Heavy spring physics curve for hover interactions
  const heavyPhysics = "transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]";

  return (
    <section className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 bg-white">
      
      {/* ------------------------------------------- */}
      {/* 1. LEFT TEXT AREA                           */}
      {/* ------------------------------------------- */}
      <div className="flex-1 space-y-8 relative z-10 max-w-2xl">
        
        {/* Top Mini Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold shadow-sm">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          New Batch Enrolling: Generative AI & RAG 2026
        </div>

        <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
          Master your future <br />
          <span className="text-blue-600">with Vidhyora.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
          Launch your career in AI, Generative AI, and Soft Skills. Learn from industry leaders, complete real-world projects, and get verified credentials.
        </p>

        {/* ========================================================================= */}
        {/* ACTION BUTTONS (Single Line, Hover Animations Only)                       */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-3 pt-2 w-full">
          
          {/* Primary CTA */}
          <Link 
            href="/courses" 
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-[13px] xl:text-[14px] text-white bg-blue-600 hover:bg-blue-700 hover:shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:-translate-y-1.5 active:translate-y-1 active:scale-95 whitespace-nowrap ${heavyPhysics}`}
          >
            Explore Courses <ArrowRightIcon />
          </Link>

          {/* Secondary CTA */}
          <Link 
            href="/corporate-training" 
            className={`group flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-[13px] xl:text-[14px] text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 active:translate-y-1 active:scale-95 whitespace-nowrap ${heavyPhysics}`}
          >
            <BuildingIcon />
            <span>Vidhyora for Business</span>
          </Link>

          {/* Tertiary CTA - Watch Demo Classes */}
          <Link 
            href="/demo" 
            className={`group flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-[13px] xl:text-[14px] text-blue-700 bg-blue-50 border border-blue-100 hover:bg-blue-100 hover:border-blue-200 hover:shadow-[0_10px_30px_rgba(37,99,235,0.15)] hover:-translate-y-1.5 active:translate-y-1 active:scale-95 whitespace-nowrap ${heavyPhysics}`}
          >
            <PlayCircleIcon />
            <span>Watch Demo Classes</span>
          </Link>

        </div>

        {/* Discovery Tags */}
        <div className="pt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider mr-1">Popular:</span>
          {['Generative AI', 'Applied RAG', 'AI Mastery', 'Soft Skills','Digital Marketing'].map((tag) => (
            <Link
              key={tag}
              href={`/courses`}
              className="text-xs font-bold text-slate-600 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 px-3 py-1.5 rounded-lg border border-slate-200/60 transition-colors shadow-sm"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
      
      {/* ------------------------------------------- */}
      {/* 2. RIGHT GRAPHIC: SEAMLESS FLOATING MARQUEE */}
      {/* ------------------------------------------- */}
      <div className="flex-1 w-full h-[520px] lg:h-[640px] xl:h-[720px] relative overflow-hidden marquee-wrapper flex gap-5 xl:gap-8 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] -webkit-mask-image:-webkit-linear-gradient(top,transparent,black_10%,black_90%,transparent)">
        
        {/* Physics Smooth Scrolling Animations ONLY */}
        <style dangerouslySetInnerHTML={{__html: `
          /* Marquee Track */
          .marquee-up { animation: scrollUp 40s linear infinite; }
          .marquee-down { animation: scrollDown 40s linear infinite; }
          
          /* Pause entire track smoothly when hovering over the container */
          .marquee-wrapper:hover .marquee-up,
          .marquee-wrapper:hover .marquee-down { animation-play-state: paused; }

          @keyframes scrollUp {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          @keyframes scrollDown {
            0% { transform: translateY(-50%); }
            100% { transform: translateY(0); }
          }
        `}} />

        {/* ================================== */}
        {/* COLUMN 1 (Scrolling UP)            */}
        {/* ================================== */}
        <div className="w-1/2 h-max marquee-up">
          <div className="w-full">
            {col1.map((src, i) => (
              <div key={`col1-a-${i}`} className="pb-5 xl:pb-8">
                <div className="relative w-full h-[240px] md:h-[300px] xl:h-[380px] rounded-3xl overflow-hidden group cursor-pointer shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] ring-1 ring-slate-900/5 bg-slate-100">
                  <Image 
                    src={src} 
                    alt={`Vidhyora showcase ${i}`} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="w-full">
            {col1.map((src, i) => (
              <div key={`col1-b-${i}`} className="pb-5 xl:pb-8">
                <div className="relative w-full h-[240px] md:h-[300px] xl:h-[380px] rounded-3xl overflow-hidden group cursor-pointer shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] ring-1 ring-slate-900/5 bg-slate-100">
                  <Image 
                    src={src} 
                    alt={`Vidhyora showcase ${i}`} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================== */}
        {/* COLUMN 2 (Scrolling DOWN)          */}
        {/* ================================== */}
        <div className="w-1/2 h-max marquee-down">
          <div className="w-full">
            {col2.map((src, i) => (
              <div key={`col2-a-${i}`} className="pb-5 xl:pb-8">
                <div className="relative w-full h-[240px] md:h-[300px] xl:h-[380px] rounded-3xl overflow-hidden group cursor-pointer shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] ring-1 ring-slate-900/5 bg-slate-100">
                  <Image 
                    src={src} 
                    alt={`Vidhyora showcase ${i+3}`} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="w-full">
            {col2.map((src, i) => (
              <div key={`col2-b-${i}`} className="pb-5 xl:pb-8">
                <div className="relative w-full h-[240px] md:h-[300px] xl:h-[380px] rounded-3xl overflow-hidden group cursor-pointer shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] ring-1 ring-slate-900/5 bg-slate-100">
                  <Image 
                    src={src} 
                    alt={`Vidhyora showcase ${i+3}`} 
                    fill 
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}