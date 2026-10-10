"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

// --- Premium SVG Icons ---
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 shrink-0">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

export default function UpcomingCohorts() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await fetch("/api/cohorts");
        const data = await res.json();
        const activeSessions = data.filter((s: any) => s.status !== "Completed");
        setSessions(activeSessions);
      } catch (error) {
        console.error("Failed to fetch sessions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, []);

  if (loading || sessions.length === 0) return null; 

  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* ========================================= */}
        {/* HEADER SECTION                            */}
        {/* ========================================= */}
        <div className="mb-16 md:mb-20 max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
            {/* Pulsing Status Dot */}
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Live & Upcoming
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Masterclasses & <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Cohorts
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 font-medium leading-relaxed mt-6">
            Join our expert-led interactive sessions. Reserve your spot before the cohort fills up and gain access to elite industry knowledge.
          </p>
        </div>

        {/* ========================================= */}
        {/* PREMIUM CARD GRID                         */}
        {/* ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sessions.map((session) => (
            <div 
              key={session.id} 
              className="bg-white rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-2xl hover:border-blue-200 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col overflow-hidden"
            >
              
              {/* Image Container with Inner Gradient */}
              <div className="w-full h-56 relative overflow-hidden bg-slate-100 shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10 pointer-events-none"></div>
                <img 
                  src={session.imageUrl} 
                  alt={session.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]" 
                />
                
                {/* Dynamic Status Badge */}
                <div className="absolute top-5 left-5 z-20">
                  <span className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg shadow-sm backdrop-blur-md border ${
                    session.status === 'Live Now' 
                      ? 'bg-red-500/90 text-white border-red-400' 
                      : 'bg-white/95 text-slate-900 border-white/20'
                  }`}>
                    {session.status}
                  </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8 flex flex-col flex-1 relative">
                
                {/* Subtle Hover Glow inside Card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>

                <p className="text-[11px] font-black text-blue-600 mb-3 uppercase tracking-widest">
                  Instructor: {session.instructor}
                </p>
                
                <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                  {session.title}
                </h3>
                
                <p className="text-sm font-medium text-slate-500 mb-8 line-clamp-2 leading-relaxed flex-1">
                  {session.description}
                </p>

                {/* Footer Data & Action Button */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto relative z-10">
                  
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2.5 text-slate-400">
                      <CalendarIcon />
                      <span className="text-xs font-bold text-slate-700 tracking-wide">{session.date}</span>
                    </div>
                    
                    <div className="flex items-center gap-2.5 text-slate-400">
                      <ClockIcon />
                      <span className="text-xs font-bold text-slate-700 tracking-wide">{session.time} IST</span>
                    </div>
                  </div>
                  
                  <Link 
                    href={session.link || `/cohorts/${session.id}`}
                    className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-600/20 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 flex items-center justify-center"
                  >
                    Reserve
                  </Link>

                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}