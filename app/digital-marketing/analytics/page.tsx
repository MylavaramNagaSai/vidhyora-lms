"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const BarChartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-orange-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const PieChartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>);
const ServerIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>);
const ActivityIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>);

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-orange-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-orange-600/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border-orange-100 border text-orange-600 font-black text-[10px] tracking-widest uppercase mb-6">
              Module 04 • Digital Marketing
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Analytics <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Attribution Models.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Data is useless without interpretation. Master enterprise-grade tracking, multi-touch attribution models, and beautiful data visualization to prove ROI to stakeholders.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Digital+Marketing" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 shadow-orange-600/20 text-white rounded-2xl font-black text-lg transition-all shadow-xl hover:-translate-y-0.5">
                Explore Courses <ArrowRightIcon />
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 45+ hours of data engineering</p>
            </div>
          </div>

          <div className="w-full lg:w-[450px] shrink-0">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-orange-100 to-transparent opacity-50 rounded-bl-[100px]"></div>
              <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-8 border border-orange-100 relative z-10">
                <BarChartIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Google Analytics 4 (GA4) Deep Dive",
                  "Google Tag Manager (GTM) Server-Side",
                  "Multi-Touch Attribution Modeling",
                  "Looker Studio & Data Visualization",
                  "LTV, CAC, and Unit Economics"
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
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">99%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Data Accuracy</p>
              <p className="text-slate-500 text-xs mt-3">Achieved by bypassing ad-blockers and iOS restrictions using Server-Side GTM.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400 tracking-tight mb-2">10B+</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Events Processed</p>
              <p className="text-slate-500 text-xs mt-3">Monthly data volume managed efficiently by our alumni data architects.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">3x</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Faster Reporting</p>
              <p className="text-slate-500 text-xs mt-3">By automating daily media buying reports through Looker Studio and BigQuery.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Stop guessing. <br/> Start measuring correctly.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            In a post-iOS14 privacy world, relying on platform dashboards is a recipe for disaster. We teach you how to build a robust, first-party data infrastructure that tells you exactly where your revenue is coming from.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: GA4 & BigQuery (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                <BarChartIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">GA4 & BigQuery Architecture</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Move beyond standard reports. Learn event-based architecture, custom dimensions, debugging, and how to seamlessly export your raw GA4 data into Google BigQuery for advanced SQL analysis.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Event Architecture", "Custom Dimensions", "BigQuery SQL", "Data Retention"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Server-Side GTM (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm hover:shadow-xl hover:shadow-amber-900/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-900/30 blur-2xl rounded-full"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-amber-400 rounded-xl flex items-center justify-center mb-6">
                <ServerIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Server-Side Tracking</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Bypass ad blockers and ITP restrictions. Build a first-party data collection server to ensure 100% accurate conversion data.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-amber-950 border border-amber-800 text-amber-400 text-xs font-bold rounded-lg">First-Party Data</span>
              </div>
            </div>
          </div>

          {/* Card 3: Attribution Models (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-6">
                <ActivityIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Multi-Touch Attribution</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Understand the customer journey. Analyze Markov chains, data-driven attribution, and how to credit upper-funnel touchpoints.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-rose-50 text-rose-700 text-xs font-bold rounded-lg">Customer Journey</span>
              </div>
            </div>
          </div>

          {/* Card 4: Data Visualization (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-8 border border-orange-400 shadow-sm hover:shadow-xl shadow-orange-600/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6">
                <PieChartIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Looker Studio & Dashboards</h3>
              <p className="text-orange-50 font-medium mb-8 max-w-md">
                Raw data is hard to read. Learn how to blend multiple data sources (Google Ads, Meta, Shopify, GA4) into beautiful, automated, real-time executive dashboards that prove your marketing ROI.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Data Blending", "Executive Dashboards", "Calculated Fields", "Real-time APIs"].map((tag, i) => (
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
              <h4 className="text-xl font-black text-slate-900 mb-3">Marketing Directors</h4>
              <p className="text-slate-600 font-medium text-sm">Gain ultimate visibility into your marketing mix. Stop arguing over conflicting data from Facebook and Google dashboards.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Data Analysts</h4>
              <p className="text-slate-600 font-medium text-sm">Bridge the gap between raw SQL and marketing context. Learn how to build tracking frameworks that media buyers actually use.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Media Buyers</h4>
              <p className="text-slate-600 font-medium text-sm">An ad is only as good as its tracking. Learn to set up Server-Side GTM to feed high-quality conversion data back to the algorithms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">In God we trust. <br/> All others must bring data.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Analytics tracks today and gain access to premium Looker Studio templates, GTM container exports, and direct mentorship.</p>
          <Link href="/courses?category=Digital+Marketing" className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-orange-600/20 hover:-translate-y-1">
            Browse Analytics Courses <ArrowRightIcon />
          </Link>
        </div>
      </section>
      
    </main>
  );
}