"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const DownloadIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>);
const UserCheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>);
const MicCameraIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M2 2l20 20"></path><path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"></path><path d="M16 16v-1a4 4 0 0 0-3.3-3.9"></path><path d="M12 2v2"></path><path d="M4 14a8 8 0 0 0 14.8 4"></path><path d="M3 3l18 18"></path></svg>);
const MonitorIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const VideoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>);

export default function ZoomSetupPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200 overflow-hidden font-sans">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        @keyframes blob-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        .animate-blob { animation: blob-spin 25s linear infinite; }
      `}} />

      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-slate-950 border-b border-slate-800">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-[10%] w-[600px] h-[600px] bg-blue-600/20 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-screen"></div>
        <div className="absolute top-1/2 right-[10%] w-[500px] h-[500px] bg-cyan-600/10 blur-[100px] pointer-events-none rounded-full animate-blob mix-blend-screen" style={{animationDelay: '-10s'}}></div>
        
        <div className="max-w-[900px] mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
            <VideoIcon /> System Requirements
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Prepare for your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Live Cohorts.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            Our masterclasses are highly interactive. To ensure you get the most out of your 1:1 mentorship and group discussions, please follow this quick setup guide before your first session.
          </p>

        </div>
      </section>

      {/* 2. STEP-BY-STEP GUIDE */}
      <section className="py-24 relative z-20">
        <div className="max-w-[1000px] mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] group relative overflow-hidden">
              <div className="absolute top-0 right-0 text-9xl font-black text-slate-50 -mt-8 -mr-4 pointer-events-none select-none transition-transform duration-500 group-hover:scale-110">1</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:rotate-6 transition-transform duration-300">
                  <DownloadIcon />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Download Zoom Client</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-8">
                  For the best experience and to use advanced features like breakout rooms and screen sharing, please install the official Zoom Desktop Client rather than joining via a web browser.
                </p>
                <a href="https://zoom.us/download" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-blue-600 text-white rounded-xl font-bold text-sm transition-colors shadow-sm">
                  Download Zoom <ArrowRightIcon />
                </a>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] group relative overflow-hidden delay-100">
              <div className="absolute top-0 right-0 text-9xl font-black text-slate-50 -mt-8 -mr-4 pointer-events-none select-none transition-transform duration-500 group-hover:scale-110">2</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:-rotate-6 transition-transform duration-300">
                  <UserCheckIcon />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Sign In Securely</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-8">
                  Our meetings are securely locked. You must be signed into your Zoom account using the <strong>exact same email address</strong> you used to register for the Vidhyora cohort.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 text-amber-700 rounded-lg text-xs font-bold">
                  Important: Guest access is disabled.
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] group relative overflow-hidden delay-200">
              <div className="absolute top-0 right-0 text-9xl font-black text-slate-50 -mt-8 -mr-4 pointer-events-none select-none transition-transform duration-500 group-hover:scale-110">3</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:rotate-6 transition-transform duration-300">
                  <MicCameraIcon />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Test Audio & Video</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-8">
                  Cohorts require active participation. Please ensure your webcam is working and you are in a quiet environment. We recommend using a headset with a dedicated microphone.
                </p>
                <a href="https://zoom.us/test" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-bold text-sm transition-colors border border-slate-200">
                  Run a Test Meeting <ArrowRightIcon />
                </a>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[600ms] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] group relative overflow-hidden delay-300">
              <div className="absolute top-0 right-0 text-9xl font-black text-slate-50 -mt-8 -mr-4 pointer-events-none select-none transition-transform duration-500 group-hover:scale-110">4</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:-rotate-6 transition-transform duration-300">
                  <MonitorIcon />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Join the Classroom</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-8">
                  Your class links are never emailed for security reasons. To join a live session, simply log into your Vidhyora LMS Dashboard and click "Join Zoom Room" on your scheduled class.
                </p>
                <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl font-bold text-sm transition-colors border border-blue-200">
                  Go to LMS Dashboard <ArrowRightIcon />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. HELP BANNER */}
      <section className="pb-24">
        <div className="max-w-[1000px] mx-auto px-6">
          <div className="bg-slate-900 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10 text-center md:text-left">
              <h3 className="text-2xl font-black text-white mb-2">Still having technical issues?</h3>
              <p className="text-slate-400 font-medium">Our technical support team is available 30 minutes before every live cohort.</p>
            </div>
            
            <div className="relative z-10 shrink-0">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 hover:bg-blue-50 rounded-xl font-black text-sm transition-colors shadow-lg hover:-translate-y-1">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}