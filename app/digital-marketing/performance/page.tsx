"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const TargetIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-blue-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const TrendingUpIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>);
const SearchIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const LayersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>);
const ActivityIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>);

export default function PerformanceMarketingPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border-blue-100 border text-blue-600 font-black text-[10px] tracking-widest uppercase mb-6">
              Module 01 • Digital Marketing
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Performance Marketing <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Paid Scaling.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Stop guessing with your ad spend. Learn how to architect highly profitable, scalable paid acquisition campaigns across Meta, Google, and emerging networks using data-driven bidding strategies.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Digital+Marketing" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 shadow-blue-600/20 text-white rounded-2xl font-black text-lg transition-all shadow-xl hover:-translate-y-0.5">
                Explore Courses <ArrowRightIcon />
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 50+ hours of advanced curriculum</p>
            </div>
          </div>

          <div className="w-full lg:w-[450px] shrink-0">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100 to-transparent opacity-50 rounded-bl-[100px]"></div>
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 border border-blue-100 relative z-10">
                <TargetIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Meta Ads Ecosystem (Advantage+, CAPI)",
                  "Google Search, Display & PMax",
                  "Budget Pacing & ROAS Optimization",
                  "A/B Testing & CRO",
                  "Programmatic & Display Networks"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircleIcon />
                    <span className="text-slate-700 font-bold leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DATA & METRICS SECTION (Dark Premium) */}
      <section className="bg-slate-950 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">3.5x</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Average ROAS Increase</p>
              <p className="text-slate-500 text-xs mt-3">Achieved by alumni implementing advanced conversion API structures.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 tracking-tight mb-2">$50M+</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Ad Spend Managed</p>
              <p className="text-slate-500 text-xs mt-3">Curriculum designed by experts managing 8-figure enterprise budgets.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">-40%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">CPA Reduction</p>
              <p className="text-slate-500 text-xs mt-3">Through rigorous A/B testing frameworks and funnel optimization.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Comprehensive mastery. <br/> No fluff attached.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            We don't teach you how to boost posts. We teach you how to build robust, machine-learning-friendly campaign architectures that survive algorithm updates.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Meta Ads (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUpIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Meta Advantage+ & Paid Social</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Master the Meta algorithm. Move beyond manual targeting and learn how to structure accounts for machine learning, set up the Conversions API (CAPI), and utilize dynamic creative testing frameworks.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["CAPI Integration", "Advantage+ Shopping", "Creative Sandbox", "Pixel Architecture"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Google Ads (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm hover:shadow-xl hover:shadow-blue-900/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-900/30 blur-2xl rounded-full"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-cyan-400 rounded-xl flex items-center justify-center mb-6">
                <SearchIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Google Intent & PMax</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Capture high-intent search traffic. Learn advanced SKAG/STAG structures, exact match bidding, and how to tame Google's Performance Max algorithms.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-cyan-950 border border-cyan-800 text-cyan-400 text-xs font-bold rounded-lg">High-Intent Capture</span>
              </div>
            </div>
          </div>

          {/* Card 3: CRO (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <LayersIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">CRO & Funnels</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Traffic is meaningless if it doesn't convert. Learn landing page psychology, friction reduction, and multivariate testing.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg">Conversion Rate Optimization</span>
              </div>
            </div>
          </div>

          {/* Card 4: Analytics (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 border border-blue-500 shadow-sm hover:shadow-xl shadow-blue-600/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6">
                <ActivityIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Data-Driven Attribution</h3>
              <p className="text-blue-100 font-medium mb-8 max-w-md">
                Stop relying on platform-reported numbers. Master Server-Side tracking, Google Tag Manager, GA4, and build automated Looker Studio dashboards that reveal your true Customer Acquisition Cost (CAC).
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Server-Side GTM", "GA4 Configuration", "Looker Dashboards", "UTM Architecture"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-black/20 backdrop-blur-md text-white border border-white/20 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. WHO IS THIS FOR SECTION */}
      <section className="bg-white border-t border-slate-200 py-24">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-12 tracking-tight">Built for modern growth professionals.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Agency Owners</h4>
              <p className="text-slate-600 font-medium text-sm">Standardize your media buying processes, improve client retention with better ROAS, and train your junior buyers instantly.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Founders & Startups</h4>
              <p className="text-slate-600 font-medium text-sm">Stop burning cash on outsourced agencies. Learn how to profitably acquire customers and scale your brand internally.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Career Marketers</h4>
              <p className="text-slate-600 font-medium text-sm">Transition from a generalist to a highly-paid performance specialist by mastering the technical side of ad buying.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Stop renting traffic. <br/> Start acquiring customers.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Performance Marketing tracks today and gain access to live cohorts, proven ad templates, and direct mentorship.</p>
          <Link href="/courses?category=Digital+Marketing" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-600/20 hover:-translate-y-1">
            Browse Performance Courses <ArrowRightIcon />
          </Link>
        </div>
      </section>
      
    </main>
  );
}