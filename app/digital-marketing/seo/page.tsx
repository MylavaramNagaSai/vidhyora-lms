"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const SearchIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-indigo-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const CodeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>);
const NetworkIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>);
const DatabaseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>);

export default function SeoPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-indigo-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-600/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border-indigo-100 border text-indigo-600 font-black text-[10px] tracking-widest uppercase mb-6">
              Module 02 • Digital Marketing
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              SEO & Organic <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Growth Engineering.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Build sustainable, long-term traffic engines. Master the technical architecture of search engine optimization, topical authority mapping, and high-DA link acquisition.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Digital+Marketing" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20 text-white rounded-2xl font-black text-lg transition-all shadow-xl hover:-translate-y-0.5">
                Explore Courses <ArrowRightIcon />
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 40+ hours of technical curriculum</p>
            </div>
          </div>

          <div className="w-full lg:w-[450px] shrink-0">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-100 to-transparent opacity-50 rounded-bl-[100px]"></div>
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 border border-indigo-100 relative z-10">
                <SearchIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Technical SEO & Core Web Vitals",
                  "Keyword Clustering & Intent Mapping",
                  "Schema Markup & Rich Snippets",
                  "Content Hubs & Topical Authority",
                  "White-hat Link Building & Digital PR"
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
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">300%</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Average Organic Lift</p>
              <p className="text-slate-500 text-xs mt-3">Achieved within 6 months by applying our topical mapping frameworks.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight mb-2">10M+</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Monthly Impressions</p>
              <p className="text-slate-500 text-xs mt-3">Generated across alumni projects using programmatic SEO structures.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">$0</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Cost Per Click (CPC)</p>
              <p className="text-slate-500 text-xs mt-3">The ultimate advantage of a perfectly optimized organic traffic engine.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Beyond basic keywords. <br/> Pure search engineering.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            We don't teach you how to stuff keywords into WordPress. We teach you server-side rendering, schema injection, and large-scale digital PR strategies that actually move the needle.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Technical SEO (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <CodeIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Technical SEO & Architecture</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                Ensure Google can actually crawl and understand your site. Master Core Web Vitals optimization, JavaScript SEO rendering, canonicalization, and advanced JSON-LD Schema markup.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Core Web Vitals", "Crawl Budget", "JS Rendering", "Schema Markup"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Topical Authority (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm hover:shadow-xl hover:shadow-purple-900/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-900/30 blur-2xl rounded-full"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-purple-400 rounded-xl flex items-center justify-center mb-6">
                <DatabaseIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Topical Authority</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Dominate your niche by building highly structured Content Hubs and semantic keyword clusters that establish unparalleled expertise.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-purple-950 border border-purple-800 text-purple-400 text-xs font-bold rounded-lg">Semantic Clusters</span>
              </div>
            </div>
          </div>

          {/* Card 3: Link Building (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center mb-6">
                <NetworkIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Digital PR & Links</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Stop sending spam emails. Learn how to craft data-driven stories and use HARO/Featured snippets to earn high-DR backlinks naturally.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-violet-50 text-violet-700 text-xs font-bold rounded-lg">Authority Acquisition</span>
              </div>
            </div>
          </div>

          {/* Card 4: Programmatic SEO (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 border border-indigo-500 shadow-sm hover:shadow-xl shadow-indigo-600/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6">
                <SearchIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Programmatic & AI SEO</h3>
              <p className="text-indigo-100 font-medium mb-8 max-w-md">
                Scale your organic footprint exponentially. Learn how to safely leverage GenAI, databases, and dynamic routing to generate thousands of perfectly optimized landing pages (without triggering spam penalties).
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Programmatic SEO", "AI Content Guardrails", "Dynamic Routing", "Database SEO"].map((tag, i) => (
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
              <h4 className="text-xl font-black text-slate-900 mb-3">Content Leads</h4>
              <p className="text-slate-600 font-medium text-sm">Transform your blog from a cost center into an organic lead generation engine using data-driven topical maps.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Startup Founders</h4>
              <p className="text-slate-600 font-medium text-sm">Stop paying for every single click. Build an organic moat that protects your business from rising paid advertising costs.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Technical Marketers</h4>
              <p className="text-slate-600 font-medium text-sm">Bridge the gap between marketing and engineering by learning the precise mechanics of crawling and rendering.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Stop renting traffic. <br/> Start owning your audience.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our SEO Engineering tracks today and gain access to advanced technical audits, schema templates, and direct mentorship.</p>
          <Link href="/courses?category=Digital+Marketing" className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-600/20 hover:-translate-y-1">
            Browse SEO Courses <ArrowRightIcon />
          </Link>
        </div>
      </section>
      
    </main>
  );
}