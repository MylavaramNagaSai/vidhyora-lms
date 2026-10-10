"use client";
import React, { useState } from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const BriefcaseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const ZapIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>);
const ShieldCheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const SendIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>);

export default function HireGraduatesPage() {
  // Form State for HR/Recruiters
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [roleRequirements, setRoleRequirements] = useState('');

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !contactName) return;

    const waMessage = `Hello Vidhyora Placement Cell,\n\nWe are interested in hiring your graduates.\n\n*Company:* ${company}\n*Contact Person:* ${contactName}\n*Requirements:* ${roleRequirements || 'Looking to discuss open roles.'}`;
    const encodedMessage = encodeURIComponent(waMessage);
    const whatsappUrl = `https://wa.me/919886629578?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setCompany('');
    setContactName('');
    setRoleRequirements('');
  };

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-indigo-200 overflow-hidden font-sans">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blob-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.1); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        .animate-blob { animation: blob-spin 30s linear infinite; }
      `}} />

      {/* 1. CORPORATE HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-slate-950 border-b border-slate-800">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-1/2 left-[10%] w-[600px] h-[600px] bg-blue-600/20 blur-[120px] pointer-events-none rounded-full animate-blob mix-blend-screen"></div>
        <div className="absolute top-1/2 right-[10%] w-[500px] h-[500px] bg-indigo-600/20 blur-[100px] pointer-events-none rounded-full animate-blob mix-blend-screen" style={{animationDelay: '-15s'}}></div>
        
        <div className="max-w-[1000px] mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-black text-[10px] tracking-widest uppercase mb-8 shadow-sm backdrop-blur-md">
            <BriefcaseIcon /> Corporate Placement Cell
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
            Hire the top 1% of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Tech & AI Talent.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed mb-10">
            Skip the resume screening. Vidhyora graduates are rigorously trained, project-tested, and day-one ready to execute complex AI workflows and leadership roles.
          </p>

        </div>
      </section>

      {/* 2. WHY HIRE FROM US (Bento Grid) */}
      <section className="py-24 relative z-20">
        <div className="max-w-[1200px] mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">Why partner with Vidhyora?</h2>
            <p className="text-lg text-slate-600 font-medium">We do the hard work of vetting and training so your HR team doesn't have to.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 group">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <ShieldCheckIcon />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Pre-Vetted Excellence</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Every graduate has passed rigorous checkpoint exams and deployed live production projects. We only recommend candidates who meet elite enterprise standards.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 group delay-100">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <ZapIcon />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Day-One Ready</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Our curriculum focuses entirely on practical application. Graduates are already proficient in modern toolstacks like OpenAI APIs, LangChain, and advanced Automation.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-2 transition-transform duration-500 group delay-200">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
                <UsersIcon />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Zero Hiring Fees</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                We believe in empowering our alumni ecosystem. There are absolutely no placement fees, commissions, or hidden costs for organizations hiring from our talent pool.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. HIRING PROCESS & CONTACT FORM */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            
            {/* LEFT: The Process Steps */}
            <div className="flex-1 w-full">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-10">Our seamless hiring process.</h2>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-blue-500 before:to-slate-200">
                
                {/* Step 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 border-4 border-white text-indigo-600 font-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">1</div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm ml-6 md:ml-0">
                    <h4 className="text-lg font-black text-slate-900 mb-1">Share Requirements</h4>
                    <p className="text-slate-600 font-medium text-sm leading-relaxed">Submit your open roles and technical requirements to our placement team.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 border-4 border-white text-blue-600 font-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">2</div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm ml-6 md:ml-0">
                    <h4 className="text-lg font-black text-slate-900 mb-1">Receive Curated Profiles</h4>
                    <p className="text-slate-600 font-medium text-sm leading-relaxed">Within 48 hours, we provide a shortlisted batch of candidates whose skillsets match your exact needs.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 border-4 border-white text-slate-600 font-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">3</div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm ml-6 md:ml-0">
                    <h4 className="text-lg font-black text-slate-900 mb-1">Interview & Onboard</h4>
                    <p className="text-slate-600 font-medium text-sm leading-relaxed">Conduct your standard technical rounds and hire the best fits directly, with zero commission fees.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT: Corporate Contact Form */}
            <div className="w-full lg:w-[480px] shrink-0">
              <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-200 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
                
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Become a Hiring Partner</h3>
                <p className="text-slate-500 font-medium mb-8 text-sm leading-relaxed">
                  Connect instantly with our placement directors to fulfill your urgent technical hiring needs.
                </p>

                <form onSubmit={handlePartnerSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Company Name *</label>
                    <input 
                      type="text" 
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">HR / Contact Person *</label>
                    <input 
                      type="text" 
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 ml-1">Open Roles & Requirements</label>
                    <textarea 
                      rows={3}
                      value={roleRequirements}
                      onChange={(e) => setRoleRequirements(e.target.value)}
                      placeholder="e.g. Looking for 3 AI Engineers with RAG experience..."
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder-slate-400 resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white px-6 py-4 rounded-xl font-black text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-indigo-600/20 hover:-translate-y-1 active:scale-95"
                  >
                    Submit Request <SendIcon />
                  </button>
                  <p className="text-[11px] text-slate-400 font-medium text-center mt-4">
                    Submitting this form connects you securely to our official placement WhatsApp desk.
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