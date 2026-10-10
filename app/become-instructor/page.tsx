"use client";
import React, { useState } from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const GraduationCapIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>);
const GlobeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>);
const AwardIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>);
const SendIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>);
const WhatsAppIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M12.031 2.016A9.97 9.97 0 002.04 12c0 1.63.398 3.228 1.156 4.672l-1.572 5.753 5.877-1.541a9.96 9.96 0 004.53 1.082h.005c5.503 0 9.975-4.473 9.975-9.976a9.97 9.97 0 00-2.92-7.054 9.97 9.97 0 00-7.06-2.92zm0 1.677c4.58 0 8.3 3.722 8.3 8.307a8.303 8.303 0 01-8.3 8.307 8.28 8.28 0 01-4.218-1.152l-.302-.178-3.136.822.836-3.056-.195-.31A8.28 8.28 0 013.716 12c0-4.585 3.72-8.307 8.315-8.307zm4.72 11.233c-.258-.13-1.528-.754-1.764-.842-.236-.086-.41-.13-.58.13-.173.258-.668.841-.818 1.014-.15.172-.3.193-.56.064-1.393-.687-2.457-1.464-3.415-3.097-.098-.168.082-.149.336-.653.086-.172.043-.323-.021-.452-.064-.13-.58-1.398-.795-1.914-.208-.5-.42-.43-.58-.438l-.495-.008c-.172 0-.452.064-.688.323-.236.258-.903.882-.903 2.152 0 1.27.925 2.497 1.054 2.67.13.172 1.821 2.778 4.412 3.873.618.261 1.1.416 1.478.532.618.197 1.182.169 1.626.103.5-.075 1.528-.624 1.743-1.227.215-.603.215-1.119.15-1.228-.064-.107-.236-.172-.494-.301z" clipRule="evenodd" /></svg>);

export default function BecomeInstructorPage() {
  // Form State for Instructor Application
  const [name, setName] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [expertise, setExpertise] = useState('');
  const [experience, setExperience] = useState('');

  const handleInstructorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !linkedin) return;

    // Formatting the WhatsApp Message
    const waMessage = `Hello Vidhyora HR Team,\n\I would like to apply for a Faculty/Instructor position.\n\n*Name:* ${name}\n*LinkedIn Profile:* ${linkedin}\n*Core Expertise:* ${expertise || 'Not specified'}\n*Years of Experience:* ${experience || 'Not specified'}`;
    const encodedMessage = encodeURIComponent(waMessage);
    
    // Redirect to official Vidhyora WhatsApp
    const whatsappUrl = `https://wa.me/919886629578?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear form
    setName('');
    setLinkedin('');
    setExpertise('');
    setExperience('');
  };

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-violet-200 overflow-hidden font-sans">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blob-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        .animate-blob { animation: blob-spin 30s linear infinite; }
      `}} />

      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-slate-950 border-b border-slate-800">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-[10%] w-[600px] h-[600px] bg-violet-600/20 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-screen"></div>
        <div className="absolute top-1/2 right-[10%] w-[500px] h-[500px] bg-purple-600/20 blur-[100px] pointer-events-none rounded-full animate-blob mix-blend-screen" style={{animationDelay: '-15s'}}></div>
        
        <div className="max-w-[1000px] mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
            <GraduationCapIcon /> Faculty Recruitment
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
            Teach the next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400">Generation of Leaders.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            Join Dr. K.P. Sharma and our elite panel of mentors. Share your industry expertise, shape careers, and earn on a flexible, live-cohort schedule.
          </p>

        </div>
      </section>

      {/* 2. BENEFITS SECTION */}
      <section className="py-24 relative z-20">
        <div className="max-w-[1200px] mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">Why teach at Vidhyora?</h2>
            <p className="text-lg text-slate-600 font-medium">We handle the marketing, platform, and operations. You focus on what you do best: teaching.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 group">
              <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <GlobeIcon />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Global Audience</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Reach highly motivated professionals from top tier companies. Expand your personal brand and global network through our live Zoom cohorts.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 group delay-100">
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <AwardIcon />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Premium Compensation</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Your expertise is highly valued. We offer competitive revenue-sharing models and fixed payouts for our masterclass instructors.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 group delay-200">
              <div className="w-14 h-14 bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <GraduationCapIcon />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">100% Live & Remote</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Teach from anywhere in the world. Our cohorts are scheduled during evening or weekend hours, perfect for working professionals.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. INSTRUCTOR APPLICATION FORM */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            
            {/* LEFT: Text/Info */}
            <div className="flex-1 w-full text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Submit your profile.</h2>
              <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                We are currently accepting applications for industry experts in Generative AI, Prompt Engineering, Machine Learning, Corporate Leadership, and Advanced Soft Skills. 
              </p>
              <div className="inline-flex items-center gap-3 p-4 bg-violet-50 rounded-2xl border border-violet-100 text-violet-800 text-sm font-bold text-left">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-violet-200 shrink-0">💡</span>
                Please ensure your LinkedIn profile is fully updated before applying, as it serves as your primary resume.
              </div>
            </div>

            {/* RIGHT: Application Form */}
            <div className="w-full lg:w-[500px] shrink-0">
              <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-200 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
                
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Instructor Application</h3>
                <p className="text-slate-500 font-medium mb-8 text-sm leading-relaxed">
                  Fill out your details below. Our academic directors will review your profile via WhatsApp.
                </p>

                <form onSubmit={handleInstructorSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Jane Doe"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">LinkedIn Profile URL *</label>
                    <input 
                      type="url" 
                      required
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Domain Expertise</label>
                      <input 
                        type="text" 
                        value={expertise}
                        onChange={(e) => setExpertise(e.target.value)}
                        placeholder="e.g. Applied RAG"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Years of Exp.</label>
                      <input 
                        type="number" 
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="e.g. 8"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-xl font-black text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-[#25D366]/20 hover:-translate-y-1 active:scale-95 mt-4"
                  >
                    <WhatsAppIcon /> Submit via WhatsApp
                  </button>
                  <p className="text-[11px] text-slate-400 font-medium text-center mt-4">
                    By submitting, you will be redirected to WhatsApp to send your application directly to our HR desk.
                  </p>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}