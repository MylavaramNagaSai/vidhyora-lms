"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const LockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);
const ChartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>);
const VideoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>);
const CertificateIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);

export default function DashboardLandingPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200 overflow-hidden font-sans flex flex-col">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}} />

      <div className="flex-1 relative flex flex-col items-center justify-center py-20 px-6">
        
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none mix-blend-multiply"></div>
        
        {/* 1. HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm">
            <LockIcon /> Secure Student Hub
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.05] mb-6">
            Your Personal <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Learning Dashboard.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Access your live Zoom cohorts, track your progress, download class resources, and manage your verified certificates all in one secure portal.
          </p>
        </div>

        {/* 2. MOCKUP DATA CARDS (Teasing what is inside) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] w-full mx-auto mb-16 relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] delay-200">
          
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <ChartIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Progress Tracking</h3>
            <p className="text-sm text-slate-500 font-medium">Monitor your attendance, completed assignments, and checkpoint exam scores in real-time.</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 delay-100">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
              <VideoIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Live Cohort Access</h3>
            <p className="text-sm text-slate-500 font-medium">Get direct links to your upcoming Zoom masterclasses and access premium session recordings.</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 delay-200">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <CertificateIcon />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Verified Certificates</h3>
            <p className="text-sm text-slate-500 font-medium">Download and share your blockchain-verified certificates directly to your LinkedIn profile.</p>
          </div>

        </div>

        {/* 3. LMS LOGIN BUTTON (Redirects to /login) */}
        <div className="relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 flex flex-col items-center">
          
          {/* Main Action Button */}
          <Link href="/login" className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-12 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_15px_40px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 group relative overflow-hidden">
            <LockIcon />
            <span className="relative z-10 flex items-center gap-2">Proceed to LMS Login <ArrowRightIcon /></span>
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
          </Link>
          
          <p className="text-sm font-bold text-slate-400 mt-6 text-center">
            Authorized students only. If you haven't enrolled in a cohort yet, <br className="hidden md:block" />
            please <Link href="/signup" className="text-blue-600 hover:underline">submit an application here</Link>.
          </p>
        </div>

      </div>
    </main>
  );
}