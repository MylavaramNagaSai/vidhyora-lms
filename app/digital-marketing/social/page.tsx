"use client";
import React from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const VideoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>);
const HeartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>);
const MessageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>);

export default function SocialMediaPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-20 lg:pt-28 lg:pb-24 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-emerald-600/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border-emerald-100 border text-emerald-600 font-black text-[10px] tracking-widest uppercase mb-6">
              Module 03 • Digital Marketing
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Social Media <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">Brand Strategy.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-10 max-w-xl leading-relaxed">
              Transform followers into brand advocates. Learn the psychology of viral content, cross-platform audience building, and community management in the modern attention economy.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/courses?category=Digital+Marketing" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20 text-white rounded-2xl font-black text-lg transition-all shadow-xl hover:-translate-y-0.5">
                Explore Courses <ArrowRightIcon />
              </Link>
              <p className="text-sm font-bold text-slate-500">Over 35+ hours of creative strategy</p>
            </div>
          </div>

          <div className="w-full lg:w-[450px] shrink-0">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-100 to-transparent opacity-50 rounded-bl-[100px]"></div>
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 border border-emerald-100 relative z-10">
                <UsersIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 relative z-10">Core Competencies</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Short-form Video & Viral Hook Mechanics",
                  "Brand Identity & Visual Storytelling",
                  "Community Management & Moderation",
                  "Influencer & Creator Partnerships",
                  "Social Listening & Trend Jacking"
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
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">50M+</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Organic Views Generated</p>
              <p className="text-slate-500 text-xs mt-3">Across TikTok, Reels, and YouTube Shorts using our retention frameworks.</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 tracking-tight mb-2">4.5x</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Engagement Lift</p>
              <p className="text-slate-500 text-xs mt-3">Average increase in meaningful interactions (saves, shares, and comments).</p>
            </div>

            <div className="text-center md:px-8 py-4">
              <h4 className="text-5xl font-black text-white tracking-tight mb-2">&lt; $0.05</h4>
              <p className="text-slate-400 font-medium text-sm tracking-wider uppercase">Earned Media Value</p>
              <p className="text-slate-500 text-xs mt-3">The cost-equivalent of reach gained entirely through strategic virality.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BENTO BOX CURRICULUM DEEP DIVE */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Master the attention economy.</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            We don't teach you how to buy fake followers. We teach you audience psychology, algorithm mechanics, and how to build a cult-like brand community that genuinely cares about your product.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Short-form Video (Large) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <VideoIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Short-Form & Viral Architecture</h3>
              <p className="text-slate-600 font-medium mb-8 max-w-md">
                The era of static images is over. Learn exactly how to script 3-second hooks, optimize retention graphs, and produce high-converting Reels, TikToks, and Shorts at scale.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Hook Psychology", "Retention Editing", "TikTok SEO", "Scripting Formulas"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Community (Small) */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm hover:shadow-xl hover:shadow-teal-900/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-900/30 blur-2xl rounded-full"></div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-slate-800 text-teal-400 rounded-xl flex items-center justify-center mb-6">
                <HeartIcon />
              </div>
              <h3 className="text-2xl font-black text-white mb-3">Community Cultivation</h3>
              <p className="text-slate-400 font-medium text-sm mb-6">
                Turn passive scrollers into brand evangelists. Learn comment section strategies, discord management, and loyalty building.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-teal-950 border border-teal-800 text-teal-400 text-xs font-bold rounded-lg">Brand Evangelism</span>
              </div>
            </div>
          </div>

          {/* Card 3: Influencers (Small) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="h-full flex flex-col">
              <div className="w-12 h-12 bg-lime-50 text-lime-600 rounded-xl flex items-center justify-center mb-6">
                <UsersIcon />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Creator Partnerships</h3>
              <p className="text-slate-600 font-medium text-sm mb-6">
                Source, negotiate, and track micro and macro influencer campaigns that drive actual sales, not just vanity metrics.
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-lime-50 text-lime-700 text-xs font-bold rounded-lg">Influencer ROI</span>
              </div>
            </div>
          </div>

          {/* Card 4: Trend Jacking (Large) */}
          <div className="md:col-span-2 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-8 border border-emerald-500 shadow-sm hover:shadow-xl shadow-emerald-600/20 transition-all duration-500 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10 h-full flex flex-col text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-xl flex items-center justify-center mb-6">
                <MessageIcon />
              </div>
              <h3 className="text-2xl font-black mb-3">Trend Jacking & Social Listening</h3>
              <p className="text-emerald-100 font-medium mb-8 max-w-md">
                Don't just join the conversation—lead it. Use advanced social listening tools to identify breaking trends, gauge brand sentiment in real-time, and execute viral "trend-jacking" campaigns before your competitors notice.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {["Sentiment Analysis", "Crisis Management", "Trend Forecasting", "Agile Content Ops"].map((tag, i) => (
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
              <h4 className="text-xl font-black text-slate-900 mb-3">Social Media Managers</h4>
              <p className="text-slate-600 font-medium text-sm">Upgrade from scheduling posts to engineering viral growth loops. Learn the high-level strategy required for Director roles.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Brand Founders</h4>
              <p className="text-slate-600 font-medium text-sm">Cut your customer acquisition costs (CAC) by building an organic media machine that attracts customers for free.</p>
            </div>
            <div className="p-6 border border-slate-100 bg-slate-50 rounded-3xl">
              <h4 className="text-xl font-black text-slate-900 mb-3">Content Creators</h4>
              <p className="text-slate-600 font-medium text-sm">Understand the deep psychology behind platform algorithms to consistently grow your audience and monetize effectively.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="bg-slate-900 py-24 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Stop posting into the void. <br/> Start engineering virality.</h2>
          <p className="text-slate-400 font-medium text-lg mb-10 max-w-2xl mx-auto">Enroll in our Social Strategy tracks today and gain access to viral templates, editing frameworks, and direct mentorship.</p>
          <Link href="/courses?category=Digital+Marketing" className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-emerald-600/20 hover:-translate-y-1">
            Browse Social Courses <ArrowRightIcon />
          </Link>
        </div>
      </section>
      
    </main>
  );
}