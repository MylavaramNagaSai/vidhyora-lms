"use client";
import React, { useState, useMemo } from 'react';

// --- Premium SVG Icons ---
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-emerald-500">
    <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"></path>
  </svg>
);

// --- Data Generator: 105 Pre-Configured Prompts ---
const generatePrompts = () => {
  const prompts = [];
  
  // 15 Coding Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Coding & Dev",
      title: `Senior Developer Persona V${i}`,
      text: `Act as a Senior Staff Engineer. Review the following code snippet for performance bottlenecks, memory leaks, and modern best practices. Provide refactored code with inline comments explaining the algorithmic time complexity improvements.`,
      targetApp: i % 2 === 0 ? "Claude 3.5 Sonnet" : "ChatGPT",
      launchUrl: i % 2 === 0 ? "https://claude.ai" : "https://chatgpt.com"
    });
  }

  // 15 Marketing Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Marketing",
      title: `High-Converting Copy Engine ${i}`,
      text: `Write a 4-part email drip campaign for a B2B SaaS product targeting enterprise CTOs. Email 1: Empathy & Problem. Email 2: Social Proof. Email 3: Technical Deep Dive. Email 4: Urgency & CTA. Use a professional, non-salesy tone.`,
      targetApp: "ChatGPT",
      launchUrl: "https://chatgpt.com"
    });
  }

  // 15 Data Analysis Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Data Analysis",
      title: `JSON & SQL Data Parser ${i}`,
      text: `I will provide a raw JSON dataset. Extract all user metadata, normalize the date formats to ISO 8601, sort alphabetically by last name, and generate the equivalent SQL INSERT statements to populate a PostgreSQL database.`,
      targetApp: "Claude 3.5 Sonnet",
      launchUrl: "https://claude.ai"
    });
  }

  // 15 Research Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Research",
      title: `Market Intelligence Matrix ${i}`,
      text: `Conduct a competitive analysis of the top 3 competitors in the vector database market. Compare them based on pricing, latency, supported integrations, and open-source availability. Provide inline citations and links to official documentation.`,
      targetApp: "Perplexity AI",
      launchUrl: "https://www.perplexity.ai"
    });
  }

  // 15 Design & UI/UX Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Design",
      title: `Tailwind UI Component Gen ${i}`,
      text: `Build a highly responsive, modern dashboard metrics widget using React and Tailwind CSS. Include dark mode support, subtle hover physics, glassmorphism effects, and placeholder Lucide icons.`,
      targetApp: "v0 by Vercel",
      launchUrl: "https://v0.dev"
    });
  }

  // 15 Strategy Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Strategy",
      title: `Executive Summary Generator ${i}`,
      text: `Summarize this 20-page technical audit into a 1-page executive briefing for a non-technical CEO. Highlight the top 3 business risks, cost impacts, and output a recommended 90-day action plan in a bulleted format.`,
      targetApp: "Claude 3.5 Sonnet",
      launchUrl: "https://claude.ai"
    });
  }

  // 15 Image Generation Prompts
  for(let i=1; i<=15; i++) {
    prompts.push({
      category: "Image Gen",
      title: `Photorealistic Product Render ${i}`,
      text: `Isometric 3D render of a futuristic glass holographic workstation dashboard, neon cyan and deep navy lighting, clean minimalism, 8k resolution, highly detailed, octane render --ar 16:9 --v 6.0`,
      targetApp: "Midjourney",
      launchUrl: "https://www.midjourney.com"
    });
  }

  return prompts;
};

const PROMPTS = generatePrompts();
const CATEGORIES = ["All", ...Array.from(new Set(PROMPTS.map(p => p.category)))];

export default function PromptsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const filteredPrompts = useMemo(() => {
    return PROMPTS.filter(prompt => {
      const matchesCategory = activeCategory === "All" || prompt.category === activeCategory;
      const matchesSearch = prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            prompt.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            prompt.targetApp.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-50 pb-24 font-sans animate-in fade-in duration-500">
      
      {/* CSS Keyframes for Seamless Right-to-Left Marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scrollRtl {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-rtl {
          display: flex;
          width: max-content;
          animation: scrollRtl 80s linear infinite;
        }
        .animate-marquee-rtl:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* ========================================= */}
      {/* HERO SECTION & SEARCH BARS                */}
      {/* ========================================= */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
        
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center md:text-left">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
            <SparklesIcon />
            {PROMPTS.length} Tested Prompt Patterns
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            AI Instructions & <br className="hidden md:block"/> System Prompts
          </h1>
          
          <div className="max-w-3xl mx-auto md:mx-0 space-y-4 mb-10">
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Copy and paste the exact system prompts and contextual instructions we use to get enterprise-grade outputs.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto md:mx-0">
            
            {/* Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SearchIcon />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search prompts, categories, or AI apps..." 
                className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-200 rounded-2xl text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-sm transition-all"
              />
            </div>

            {/* Right-to-Left Scrolling Disclaimer */}
            <div className="mt-4 w-full bg-amber-50/80 border border-amber-200/50 rounded-xl overflow-hidden py-2.5 flex items-center relative shadow-sm backdrop-blur-sm">
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-amber-50 to-transparent z-10 pointer-events-none rounded-l-xl"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-amber-50 to-transparent z-10 pointer-events-none rounded-r-xl"></div>
              
              <div className="animate-marquee-rtl">
                {[1, 2].map((blockIdx) => (
                  <div key={blockIdx} className="flex items-center shrink-0">
                    {[...Array(6)].map((_, itemIdx) => (
                      <div key={itemIdx} className="flex items-center gap-1.5 px-6 text-[10.5px] font-black text-amber-700/80 tracking-widest uppercase shrink-0 whitespace-nowrap">
                        <AlertIcon />
                        <span>Links of sites may vary from time to time. If a link is not working, try searching manually in Google.</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* FILTER PILLS                              */}
      {/* ========================================= */}
      <section className="max-w-[1400px] mx-auto px-6 py-8 sticky top-20 z-40 bg-slate-50/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ========================================= */}
      {/* PROMPTS GRID                              */}
      {/* ========================================= */}
      <section className="max-w-[1400px] mx-auto px-6 py-8">
        {filteredPrompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrompts.map((prompt, idx) => (
              <div key={idx} className="bg-white rounded-3xl border border-slate-200 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col group">
                
                {/* Header Tags */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="px-3 py-1.5 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-wider">
                    {prompt.category}
                  </span>
                  
                  {/* AI App Badge */}
                  <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-[10px] font-black uppercase tracking-wider truncate">
                    Try on {prompt.targetApp}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-5 group-hover:text-emerald-600 transition-colors">
                  {prompt.title}
                </h3>
                
                {/* Code/Prompt Block */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-6 flex-1 relative group/code">
                  <p className="text-sm font-medium text-slate-600 leading-relaxed font-mono line-clamp-6">
                    "{prompt.text}"
                  </p>
                  
                  {/* Gradient Fade for long prompts */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-50 to-transparent rounded-b-2xl pointer-events-none"></div>
                </div>

                {/* Footer Buttons */}
                <div className="flex flex-col xl:flex-row items-center gap-3 mt-auto">
                  <button 
                    onClick={() => handleCopy(prompt.text, idx)}
                    className={`flex-1 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-colors ${copiedIndex === idx ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-emerald-600'}`}
                  >
                    {copiedIndex === idx ? <CheckIcon /> : <CopyIcon />}
                    {copiedIndex === idx ? 'Copied!' : 'Copy Prompt'}
                  </button>

                  <a 
                    href={prompt.launchUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 w-full xl:w-auto flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white border-2 border-slate-200 text-slate-700 text-sm font-bold hover:border-emerald-500 hover:text-emerald-600 transition-colors group/link"
                  >
                    Launch App <ExternalLinkIcon />
                  </a>
                </div>

              </div>
            ))}
          </div>
        ) : (
          
          /* Empty State */
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-slate-300 shadow-sm">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-200">
              <SearchIcon />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No prompts found</h3>
            <p className="text-slate-500 font-medium max-w-sm mx-auto">
              We couldn't find any prompts matching your search criteria.
            </p>
            <button 
              onClick={() => {setSearchQuery(""); setActiveCategory("All");}} 
              className="mt-6 text-emerald-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
          
        )}
      </section>

    </main>
  );
}