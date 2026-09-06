import Link from 'next/link';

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

export default function Hero() {
  return (
    <section className="max-w-[1600px] mx-auto px-6 sm:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12 bg-white border-b border-gray-100">
      
      {/* Left Text Area */}
      <div className="flex-1 space-y-8">
        
        {/* Top Mini Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          New Batch Enrolling: Generative AI & RAG 2026
        </div>

        <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
          Master your future <br />
          <span className="text-blue-600">with Vidhyora.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl leading-relaxed">
          Launch your career in AI, Generative AI, and Soft Skills. Learn from industry leaders, complete real-world projects, and get verified credentials.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          {/* Primary CTA */}
          <Link 
            href="/courses" 
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-600/20"
          >
            Explore Courses <ArrowRightIcon />
          </Link>

          {/* Secondary CTA: Enterprise / B2B Option */}
          <Link 
            href="/corporate-training" 
            className="group flex items-center gap-2.5 px-7 py-4 rounded-xl font-bold text-base text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 active:scale-95 transition-all"
          >
            <BuildingIcon />
            <span>Vidhyora for Business</span>
          </Link>
        </div>

        {/* Udemy-Style Quick Discovery Tags */}
        <div className="pt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider mr-1">Popular:</span>
          {['Generative AI', 'Applied RAG', 'AI Mastery', 'Soft Skills'].map((tag) => (
            <Link
              key={tag}
              href={`/courses`}
              className="text-xs font-bold text-slate-600 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 px-3 py-1.5 rounded-lg border border-slate-200/60 transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>

      </div>
      
      {/* Right Graphic Placeholder */}
      <div className="flex-1 w-full h-[420px] lg:h-[480px] bg-gradient-to-tr from-slate-50 to-blue-50/40 rounded-3xl border border-slate-200 flex items-center justify-center shadow-xl shadow-slate-200/50 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
        <span className="text-slate-400 font-bold text-base relative z-10">Hero Graphic / Course Showcase Video</span>
      </div>
      
    </section>
  );
}