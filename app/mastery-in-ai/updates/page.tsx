"use client";
import React, { useState, useMemo } from 'react';

// --- Premium SVG Icons ---
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const RocketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-amber-500">
    <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"></path>
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

// --- Consistent Gradient Logo Component ---
const getGradient = (category: string) => {
  const hash = category.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const gradients = [
    "from-blue-500 to-indigo-600", "from-emerald-400 to-teal-600",
    "from-purple-500 to-pink-600", "from-orange-400 to-red-500",
    "from-sky-400 to-blue-600", "from-rose-400 to-orange-500"
  ];
  return gradients[hash % gradients.length];
};

const ToolLogo = ({ name, category }: { name: string, category: string }) => {
  return (
    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-white text-2xl font-black shadow-inner bg-gradient-to-br ${getGradient(category)}`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

// --- Enriched Changelog Database with Official Links ---
const CHANGELOGS = [
  {
    id: 1,
    date: "Latest Release",
    tool: "ChatGPT",
    category: "LLMs & Text",
    version: "GPT-4o & Canvas",
    title: "Introducing Canvas & Advanced Voice Mode",
    type: "major",
    link: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    changes: [
      "Rolled out Advanced Voice Mode to all Plus and Team users with 5 new custom voices.",
      "Introduced 'Canvas', a new interface for writing and coding side-by-side with ChatGPT.",
      "Added ability to fine-tune GPT-4o models directly via the API dashboard."
    ]
  },
  {
    id: 2,
    date: "Latest Release",
    tool: "Claude",
    category: "LLMs & Text",
    version: "Claude 3.5 Sonnet",
    title: "Artifacts GA & Enterprise Plan",
    type: "major",
    link: "https://support.anthropic.com/en/collections/4055271-release-notes",
    changes: [
      "Artifacts feature is now generally available for all users on mobile and web.",
      "Claude 3.5 Sonnet now ranks #1 on major coding and reasoning benchmarks.",
      "Launched the Claude Enterprise plan with a 500K context window and native GitHub integration."
    ]
  },
  {
    id: 3,
    date: "Latest Release",
    tool: "Gemini",
    category: "LLMs & Text",
    version: "Gemini 1.5 Pro",
    title: "2 Million Token Context Window",
    type: "major",
    link: "https://gemini.google.com/updates",
    changes: [
      "Expanded context window to 2 million tokens for Advanced subscribers.",
      "Gemini Live is now available on Android for seamless, conversational voice interactions.",
      "Added native integration for fetching realtime Google Workspace data (Docs, Drive, Gmail)."
    ]
  },
  {
    id: 4,
    date: "Latest Release",
    tool: "Cursor",
    category: "Coding & Dev",
    version: "v0.40+",
    title: "Composer V2 & Multi-file Edits",
    type: "minor",
    link: "https://changelog.cursor.sh/",
    changes: [
      "Composer can now automatically generate and edit multiple files simultaneously (Ctrl+I).",
      "Added native support for Claude 3.5 Sonnet and GPT-4o as default models.",
      "Improved codebase indexing speed by 40% for massive monorepos."
    ]
  },
  {
    id: 5,
    date: "Latest Release",
    tool: "Midjourney",
    category: "Image Generation",
    version: "v6.1 Release",
    title: "Enhanced Realism and Text Rendering",
    type: "major",
    link: "https://docs.midjourney.com/docs/release-notes",
    changes: [
      "Drastically improved coherence for hands, faces, and complex anatomical structures.",
      "Enhanced rendering of exact text elements inside generated images.",
      "Introduced personalized styles via the new --p parameter tracking user preferences."
    ]
  },
  {
    id: 6,
    date: "Latest Release",
    tool: "Perplexity",
    category: "Productivity",
    version: "Pages Feature",
    title: "Publishable AI Research Pages",
    type: "minor",
    link: "https://www.perplexity.ai/hub/changelog",
    changes: [
      "Users can now turn any research thread into a beautifully formatted, shareable 'Page'.",
      "Added 'Pro Search' upgrades capable of multi-step, deep-web reasoning.",
      "Integrated live financial data parsing for real-time stock and market insights."
    ]
  },
  {
    id: 7,
    date: "Latest Release",
    tool: "ElevenLabs",
    category: "Audio & Music",
    version: "Voice Design",
    title: "Generate Voices from Text Prompts",
    type: "patch",
    link: "https://elevenlabs.io/changelog",
    changes: [
      "New 'Voice Design' tool allows you to create entirely new voices by describing them (e.g., 'husky old man').",
      "Added high-quality sound effects generation directly via text prompt.",
      "Expanded multi-lingual model to support 29 languages with emotional parity."
    ]
  }
];

const CATEGORIES = ["All", ...Array.from(new Set(CHANGELOGS.map(log => log.category)))];

export default function AIUpdatesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Memoized filtering for fast search
  const filteredLogs = useMemo(() => {
    return CHANGELOGS.filter(log => {
      const matchesCategory = activeCategory === "All" || log.category === activeCategory;
      const matchesSearch = log.tool.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            log.changes.join(" ").toLowerCase().includes(searchQuery.toLowerCase());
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
      {/* EXPANDED HERO SECTION                     */}
      {/* ========================================= */}
      <section className="bg-white border-b border-slate-200 pt-20 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center md:text-left">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
            <SparklesIcon />
            Real-Time Ecosystem Feed
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            View Recent Updates to <br className="hidden md:block"/> Tools & Changelogs
          </h1>
          
          <div className="max-w-3xl mx-auto md:mx-0 space-y-4 mb-10">
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Stay ahead of the curve. Track the latest version releases, breakthrough features, and changelogs from the industry's top AI tools in real-time.
            </p>
          </div>

          {/* INCREASED LENGTH: max-w-4xl for the Search Bar & Banner */}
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
                placeholder="Search tools, features, or updates..." 
                className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-200 rounded-2xl text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 shadow-sm transition-all"
              />
            </div>

            {/* Right-to-Left Scrolling Disclaimer directly under Search */}
            <div className="mt-4 w-full bg-amber-50/80 border border-amber-200/50 rounded-xl overflow-hidden py-2.5 flex items-center relative shadow-sm backdrop-blur-sm">
              {/* Fade Edges for clean overlap */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-amber-50 to-transparent z-10 pointer-events-none rounded-l-xl"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-amber-50 to-transparent z-10 pointer-events-none rounded-r-xl"></div>
              
              <div className="animate-marquee-rtl">
                {/* Repetitive loop to ensure flawless infinite scrolling */}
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
      {/* TIMELINE FEED                             */}
      {/* ========================================= */}
      <section className="max-w-[1000px] mx-auto px-6 py-12 relative">
        
        {/* Continuous Vertical Timeline Line */}
        <div className="absolute left-[47px] md:left-[51px] top-12 bottom-12 w-0.5 bg-slate-200 hidden sm:block"></div>

        {filteredLogs.length > 0 ? (
          <div className="space-y-12">
            {filteredLogs.map((log) => (
              <div key={log.id} className="relative flex flex-col sm:flex-row gap-6 sm:gap-12 group">
                
                {/* Left Side: Dynamic Logo Node */}
                <div className="relative z-10 hidden sm:flex flex-col items-center shrink-0">
                  <div className="bg-slate-50 p-1.5 rounded-2xl border border-slate-100 shadow-sm">
                    <ToolLogo name={log.tool} category={log.category} />
                  </div>
                </div>

                {/* Right Side: Changelog Card */}
                <div className="flex-1 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl hover:border-indigo-200 transition-all duration-300">
                  
                  {/* Date & Version Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      {/* Mobile Logo Fallback */}
                      <div className="sm:hidden">
                        <ToolLogo name={log.tool} category={log.category} />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-slate-900">{log.tool}</h3>
                        <p className="text-sm font-bold text-slate-500">{log.date}</p>
                      </div>
                    </div>

                    {/* Version Tag */}
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border ${
                      log.type === 'major' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                      log.type === 'minor' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {log.type === 'major' && <RocketIcon />}
                      {log.version}
                    </div>
                  </div>

                  {/* Update Content */}
                  <h4 className="text-lg font-bold text-slate-900 mb-4 leading-tight">
                    {log.title}
                  </h4>
                  
                  <ul className="space-y-3 mb-6">
                    {log.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 font-medium text-sm md:text-base leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
                        {change}
                      </li>
                    ))}
                  </ul>

                  {/* Footer - Official Direct Link */}
                  <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Official Release Notes
                    </span>
                    <a 
                      href={log.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 transition-colors shadow-sm group/btn"
                    >
                      Read Changelog <ExternalLinkIcon />
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        ) : (
          
          /* Empty State */
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300 shadow-sm relative z-10">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-200">
              <SearchIcon />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No updates found</h3>
            <p className="text-slate-500 font-medium max-w-sm mx-auto">
              We couldn't find any changelogs matching your search criteria.
            </p>
            <button 
              onClick={() => {setSearchQuery(""); setActiveCategory("All");}} 
              className="mt-6 text-indigo-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
          
        )}
      </section>

    </main>
  );
}