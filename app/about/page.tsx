"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const SparklesIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 3v18"></path><path d="M3 12h18"></path><path d="m8.5 8.5 7 7"></path><path d="m15.5 8.5-7 7"></path></svg>);
const GlobeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>);
const BrainIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path></svg>);
const TargetIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const TrendingUpIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>);
const RocketIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>);
const ShieldCheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>);
const LightningIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-500 shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>);

export default function AboutPage() {
  
  const coreValues = [
    { title: "Knowledge for Everyone", desc: "We believe knowledge should not be limited by background, profession, age, or experience. Learn. Understand. Apply. Grow.", icon: <GlobeIcon />, color: "from-blue-500 to-cyan-500", shadow: "hover:shadow-blue-500/20" },
    { title: "AI with Purpose", desc: "Artificial Intelligence should create meaningful impact. We focus on helping people use AI responsibly to solve problems and build better solutions.", icon: <BrainIcon />, color: "from-indigo-500 to-purple-500", shadow: "hover:shadow-indigo-500/20" },
    { title: "Learn by Doing", desc: "True learning happens when knowledge becomes action. Our approach emphasizes hands-on projects and real-world applications over mere certification.", icon: <TargetIcon />, color: "from-emerald-500 to-teal-500", shadow: "hover:shadow-emerald-500/20" },
    { title: "Human Skills Matter", desc: "Technology changes how we work, but human connection remains essential. Communication, leadership, and empathy are as critical as technical skills.", icon: <UsersIcon />, color: "from-rose-500 to-pink-500", shadow: "hover:shadow-rose-500/20" },
    { title: "Continuous Growth", desc: "The world of technology never stands still. Neither should learning. We encourage curiosity, continuous upskilling, and the courage to explore.", icon: <TrendingUpIcon />, color: "from-orange-500 to-amber-500", shadow: "hover:shadow-orange-500/20" },
    { title: "Innovation & Curiosity", desc: "Curiosity leads to exploration. Exploration leads to innovation. We create an environment where learners can question, experiment, and innovate.", icon: <SparklesIcon />, color: "from-fuchsia-500 to-pink-500", shadow: "hover:shadow-fuchsia-500/20" },
    { title: "Practical Impact", desc: "Learning becomes valuable when it creates results. Our focus is on knowledge that can be immediately applied in the real world to drive change.", icon: <RocketIcon />, color: "from-cyan-500 to-blue-500", shadow: "hover:shadow-cyan-500/20" },
    { title: "Integrity & Responsibility", desc: "With greater knowledge comes greater responsibility. We believe in ethical technology, responsible AI, and professional integrity.", icon: <ShieldCheckIcon />, color: "from-violet-500 to-purple-500", shadow: "hover:shadow-violet-500/20" },
    { title: "Empowerment", desc: "Our goal is not to make you dependent on us, but capable and independent. We want you to say: 'I can learn this. I can build this. I can solve this.'", icon: <LightningIcon />, color: "from-yellow-400 to-orange-500", shadow: "hover:shadow-yellow-500/20" },
  ];

  return (
    <main className="w-full bg-white selection:bg-blue-200 overflow-hidden font-sans">
      
      {/* 1. HERO & VISION */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000"></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center animate-in fade-in slide-in-from-bottom-12 duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-700 font-black text-xs tracking-widest uppercase mb-8 shadow-sm">
            <SparklesIcon /> Vidhyora
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-8">
            Ignite <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Brilliance.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-4xl mx-auto leading-relaxed">
            To empower every individual and organization with the knowledge, skills, and confidence to thrive in an AI-driven, digitally connected world.
          </p>
        </div>
      </section>

      {/* 2. MISSION & COMMITMENT */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Our Mission</h2>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Our mission is to transform learning into real-world capability by bringing together Artificial Intelligence, Generative AI, RAG, soft skills, digital marketing, and business services under one unified ecosystem.
              </p>
              <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm mt-8 border-l-4 border-l-blue-600">
                <p className="text-xl font-black text-slate-900 italic">
                  "We don't just teach skills. We ignite the ability to learn, apply, innovate, and grow."
                </p>
              </div>
            </div>

            <div className="flex-1 w-full bg-white rounded-[2rem] p-8 md:p-10 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <h3 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-wider text-sm">Vidhyora is committed to:</h3>
              <ul className="space-y-5">
                {[
                  "Democratizing AI knowledge and its practical application.",
                  "Building human skills like leadership, empathy, and communication.",
                  "Creating digital confidence through modern web technologies.",
                  "Connecting learning with real-world scenarios and projects.",
                  "Empowering individuals at every stage of their career."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                    <CheckIcon />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 3. PHILOSOPHY BANNER (Dark Premium) */}
      <section className="bg-slate-950 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <h2 className="text-sm font-black text-blue-400 tracking-[0.3em] uppercase mb-12">The Vidhyora Philosophy</h2>
          
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-2xl md:text-4xl lg:text-5xl font-black text-white tracking-tight">
            <span>IGNITE</span>
            <span className="text-slate-700">→</span>
            <span>LEARN</span>
            <span className="text-slate-700">→</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">APPLY</span>
            <span className="text-slate-700">→</span>
            <span>INNOVATE</span>
            <span className="text-slate-700">→</span>
            <span>GROW</span>
          </div>
          
          <p className="text-slate-400 mt-12 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Ignite curiosity. Learn the knowledge. Apply it to real problems. Innovate with confidence. Grow continuously.
          </p>
        </div>
      </section>

      {/* 4. CORE VALUES (Bento Grid) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Our Core Values</h2>
            <p className="text-lg text-slate-600 font-medium">The foundational principles that guide every course we build and every student we teach.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, idx) => (
              <div 
                key={idx} 
                className={`bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 ${value.shadow} group relative overflow-hidden flex flex-col`}
              >
                {/* Background Hover Flare */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${value.color} opacity-0 group-hover:opacity-10 blur-2xl rounded-full transition-opacity duration-500`}></div>
                
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${value.color} shadow-sm mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3`}>
                  {value.icon}
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-3">{value.title}</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT WE STAND FOR */}
      <section className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">What Vidhyora Stands For</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Category 1 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-black text-indigo-600 mb-4 uppercase tracking-wide text-sm">AI & Emerging Tech</h3>
              <div className="flex flex-wrap gap-2">
                {["Artificial Intelligence", "Generative AI", "RAG AI", "Applied RAG", "AI Productivity"].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
            
            {/* Category 2 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-black text-blue-600 mb-4 uppercase tracking-wide text-sm">Digital Skills</h3>
              <div className="flex flex-wrap gap-2">
                {["Digital Marketing", "Web Design", "Web Development", "Digital Tools", "Online Business"].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>

            {/* Category 3 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-black text-rose-600 mb-4 uppercase tracking-wide text-sm">Human & Professional Skills</h3>
              <div className="flex flex-wrap gap-2">
                {["Communication", "Soft Skills", "Presentation", "Leadership", "Teamwork"].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>

            {/* Category 4 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-black text-emerald-600 mb-4 uppercase tracking-wide text-sm">Business Enablement</h3>
              <div className="flex flex-wrap gap-2">
                {["Business Services", "Digital Solutions", "Training", "Capability Development", "Tech Adoption"].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOUNDER'S INTENT */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1000px] mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-blue-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-blue-600"><path fillRule="evenodd" d="M14.447 3.027a.75.75 0 01.527.92l-4.5 16.5a.75.75 0 01-1.448-.394l4.5-16.5a.75.75 0 01.921-.526zM16.72 6.22a.75.75 0 011.06 0l5.25 5.25a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 11-1.06-1.06L21.44 12l-4.72-4.72a.75.75 0 010-1.06zm-9.44 0a.75.75 0 010 1.06L2.56 12l4.72 4.72a.75.75 0 11-1.06 1.06L.97 12.53a.75.75 0 010-1.06l5.25-5.25a.75.75 0 011.06 0z" clipRule="evenodd" /></svg>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-8">Founder's Intent</h2>
          
          <div className="space-y-6 text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            <p>
              Vidhyora was founded with a simple but powerful intention: <strong className="text-slate-900">To help people become ready for the future.</strong>
            </p>
            <p>
              Founder Kalyani envisions Vidhyora as a platform where individuals can develop themselves across both technology and human capability—from Artificial Intelligence to digital marketing, web technologies, and professional skills.
            </p>
            <p>
              The goal is not merely to teach another course. The goal is to help people understand technology, build confidence, discover opportunities, and become capable of creating their own future.
            </p>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden text-center">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-[800px] mx-auto px-6 relative z-10">
          <p className="text-blue-400 font-black tracking-[0.2em] uppercase text-sm mb-6">Our Belief</p>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Everyone has brilliance within them.</h2>
          <p className="text-slate-400 font-medium text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Vidhyora exists to provide the knowledge, tools, guidance, and opportunities that help bring that brilliance forward.
          </p>
          
          <Link href="/courses" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-blue-600/20 hover:-translate-y-1 group">
            Start Your Journey <ArrowRightIcon />
          </Link>
        </div>
      </section>

    </main>
  );
}