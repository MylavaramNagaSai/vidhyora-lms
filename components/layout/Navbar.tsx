"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import GlobalBanner from '@/components/GlobalBanner';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

const fluidTransition = "transition-all duration-300 ease-out";

export const NAV_DROPDOWNS = [
  {
    name: "Gen AI Mastery",
    href: "/mastery-in-ai",
    items: [
      { title: "Explore Generative AI Mastery Courses", desc: "Browse all certified tracks and bootcamps", href: "/courses?category=AI+Mastery", isCourseLink: true },
      { title: "AI Tools & Directory", desc: "Curated productivity and developer AI tools", href: "/mastery-in-ai" },
      { title: "AI Updates & News", desc: "Latest breakthroughs and product releases", href: "/mastery-in-ai/updates" },
      { title: "AI Instructions & Prompts", desc: "Tested prompt patterns and system prompts", href: "/mastery-in-ai/prompts" },
      { title: "AI Trends & Insights", desc: "Industry shifts and enterprise adoption", href: "/mastery-in-ai/trends" }
    ]
  },
  {
    name: "Digital Marketing",
    href: "/digital-marketing/performance",
    items: [
      { title: "Explore Marketing Courses", desc: "Master SEO, growth, and brand strategy", href: "/courses?category=Digital+Marketing", isCourseLink: true },
      { title: "Performance Marketing", desc: "Google Ads, Meta ecosystems, and paid scaling", href: "/digital-marketing/performance" }, // Updated
      { title: "SEO & Organic Growth", desc: "Technical SEO, topical authority, and content", href: "/digital-marketing/seo" }, // Updated
      { title: "Social Media Strategy", desc: "Viral mechanics, brand building, and community", href: "/digital-marketing/social" }, // Updated
      { title: "Analytics & Attribution", desc: "GA4, conversion tracking, and ROI measurement", href: "/digital-marketing/analytics" } // Updated
    ]
  },
  {
    name: "Applied RAG",
    href: "/applied-rag/document-processing",
    items: [
      { title: "Explore Applied RAG Courses", desc: "Production-ready retrieval systems", href: "/courses?category=Applied+RAG", isCourseLink: true },
      { title: "Document Processing", desc: "Chunking, cleaning, and multi-format parsing", href: "/applied-rag/document-processing" },
      { title: "Embeddings & Vector DBs", desc: "High-dimensional indexing and stores", href: "/applied-rag/embeddings" },
      { title: "Retrievers & Re-Ranking", desc: "Semantic, keyword, and hybrid search methods", href: "/applied-rag/retrievers" },
      { title: "Context Assembly & Citations", desc: "Grounded prompt injection and metadata sources", href: "/applied-rag/citations" }
    ]
  },
  {
    name: "Soft Skills",
    href: "/soft-skills/communication",
    items: [
      { title: "Explore Soft Skills Courses", desc: "Professional development and career tracks", href: "/courses?category=Soft+Skills", isCourseLink: true },
      { title: "Communication & Presentation", desc: "Public speaking and executive messaging", href: "/soft-skills/communication" },
      { title: "Leadership & EQ", desc: "Emotional intelligence and team management", href: "/soft-skills/leadership" },
      { title: "Teamwork & Time Management", desc: "Productivity routines and delegation", href: "/soft-skills/teamwork" },
      { title: "Critical Thinking & Problem Solving", desc: "Analytical models and root-cause solutions", href: "/soft-skills/critical-thinking" }
    ]
  },
  {
    name: "Train the Trainer",
    href: "/train-the-trainer/facilitation",
    items: [
      { title: "Explore Trainer Courses", desc: "Certified facilitator accreditations", href: "/courses?category=Train+the+Trainer", isCourseLink: true },
      { title: "Facilitation & Management", desc: "Classroom control and student participation", href: "/train-the-trainer/facilitation" },
      { title: "Activity-Based Learning", desc: "Experiential exercises and workshop games", href: "/train-the-trainer/activities" },
      { title: "Coaching & Feedback", desc: "1-on-1 mentorship and constructive reviews", href: "/train-the-trainer/coaching" },
      { title: "Needs Analysis & Evaluation", desc: "TNA metrics and learning outcome tests", href: "/train-the-trainer/evaluation" }
    ]
  },
  {
    name: "Social Impact",
    href: "/charity",
    items: [
      { title: "Explore Impact Programs", desc: "Community-driven tech education initiatives", href: "/courses?category=Social+Impact", isCourseLink: true },
      { title: "Donations & Relief Funds", desc: "Direct aid pipelines and grassroots grants", href: "/charity#donations" }
    ]
  }
];

const getNavIcon = (name: string) => {
  const baseClasses = `w-3.5 h-3.5 xl:w-4 xl:h-4 text-slate-400 group-hover:text-blue-500 shrink-0 ${fluidTransition}`;
  // Fixed switch cases so they perfectly match the NAV_DROPDOWNS names
  switch (name) {
    case "Gen AI Mastery": return <svg className={baseClasses} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;
    
    // NEW DIGITAL MARKETING ICON (Trending Up Chart)
    case "Digital Marketing": return <svg className={baseClasses} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
    
    case "Applied RAG": return <svg className={baseClasses} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>;
    case "Soft Skills": return <svg className={baseClasses} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
    case "Train the Trainer": return <svg className={baseClasses} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>;
    case "Social Impact": return <svg className={baseClasses} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
    default: return null;
  }
};

const PlayCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 shrink-0"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>);
const LayersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-500 shrink-0"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 shrink-0"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const ImagePlaceholderIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="text-slate-300 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>);

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [allCourses, setAllCourses] = useState<any[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const normalize = (str: string) => (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  useEffect(() => {
    const fetchAndMergeCourses = async () => {
      try {
        const [coursesSnap, vaultsSnap] = await Promise.all([
          getDocs(collection(db, 'courses')),
          getDocs(collection(db, 'mediaVaults'))
        ]);

        const publicCourses = coursesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        const mediaVaults = vaultsSnap.docs.map(doc => ({ vaultId: doc.id, ...doc.data() }));

        const mergedCourses = publicCourses.map((course: any) => {
          const courseTitle = course.title || course.name || "";
          const normTitle = normalize(courseTitle);
          const matchedVault: any = mediaVaults.find((v: any) => v.vaultId === course.id || normalize(v.name) === normTitle || normTitle.includes(normalize(v.name)) || normalize(v.name).includes(normTitle));
          const activePrice = course.salePrice || course.discountPrice || course.discountedPrice || course.offerPrice || course.price;
          const hasDiscount = (course.salePrice || course.discountPrice || course.discountedPrice || course.offerPrice) && (course.originalPrice || course.price);
          const originalPrice = hasDiscount ? (course.originalPrice || course.price) : null;

          return {
            ...course,
            title: courseTitle,
            activePrice,
            originalPrice,
            sessions: Number(matchedVault?.sessions || course.sessions || course.chapters || course.totalSessions || 0),
            totalVideos: Number(matchedVault?.totalVideos || matchedVault?.videos?.length || course.totalVideos || course.videos?.length || 0),
            days: matchedVault?.days || course.days || course.duration || null,
            level: course.level || course.difficulty || null,
            displayImage: course.thumbnail || course.imageUrl || course.image || course.coverImage || matchedVault?.thumbnail || null,
          };
        }).filter((c: any) => c.status !== 'Draft');

        setAllCourses(mergedCourses);
      } catch (error) {
        console.error("Error syncing courses for search:", error);
      }
    };
    fetchAndMergeCourses();
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      const filtered = allCourses.filter(course => {
        const title = (course.title || "").toLowerCase();
        const desc = (course.description || "").toLowerCase();
        const category = (course.category || "").toLowerCase();
        return title.includes(q) || desc.includes(q) || category.includes(q);
      });
      setSearchResults(filtered);
      setIsSearchOpen(true);
    } else {
      setSearchResults([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery, allCourses]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 flex flex-col shadow-sm bg-white border-b border-slate-200">
      
      {/* PURE FLEXBOX LAYOUT - Flawless Spacing & Zero Missing Elements */}
      <nav className="w-full">
        <div className="max-w-[1800px] mx-auto px-4 xl:px-8 w-full flex items-center justify-between h-[80px] gap-2 xl:gap-6">
          
          {/* ========================================= */}
          {/* LEFT: BRAND LOGO */}
          {/* ========================================= */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="block w-[160px] xl:w-[220px]">
              <Image 
                src="/logo.png" 
                alt="Vidhyora Logo" 
                width={350} 
                height={100} 
                priority
                className={`w-full h-auto object-contain object-left hover:opacity-80 ${fluidTransition}`}
              />
            </Link>
          </div>
          
          {/* ========================================= */}
          {/* CENTER: FULL NAVIGATION MENU */}
          {/* ========================================= */}
          <div className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 shrink-0">
            
            <Link href="/" className={`group flex items-center gap-1 text-[12px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 whitespace-nowrap ${fluidTransition}`}>
              <svg className={`w-3.5 h-3.5 xl:w-4 xl:h-4 text-slate-400 group-hover:text-blue-500 shrink-0 ${fluidTransition}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              Home
            </Link>

            {NAV_DROPDOWNS.map((nav) => (
              <div 
                key={nav.name}
                className="relative group h-[80px] flex items-center"
                onMouseEnter={() => setActiveDropdown(nav.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  href={nav.href} 
                  className={`flex items-center gap-1.5 text-[12px] xl:text-[14px] font-bold whitespace-nowrap ${fluidTransition} ${activeDropdown === nav.name ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}
                >
                  {getNavIcon(nav.name)}
                  {nav.name}
                  <svg className={`w-3.5 h-3.5 shrink-0 ${fluidTransition} ${activeDropdown === nav.name ? 'rotate-180 text-blue-600' : 'text-slate-400 group-hover:text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                </Link>

                {/* Physics Animated Dropdown Menu */}
                {activeDropdown === nav.name && (
                  <div className="absolute top-[calc(100%-0.5rem)] left-1/2 -translate-x-1/2 w-[700px] z-50 origin-top animate-in fade-in zoom-in-[0.98] slide-in-from-top-2 duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-default">
                    <div className="bg-white rounded-3xl shadow-[0_24px_80px_-12px_rgba(0,0,0,0.12)] border border-slate-100 p-4 flex gap-4">
                      
                      <div className="w-1/3 shrink-0">
                        {nav.items.filter(item => item.isCourseLink).map((courseLink, idx) => (
                          <Link key={idx} href={courseLink.href} onClick={() => setActiveDropdown(null)} className={`flex flex-col justify-between h-full bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 ${fluidTransition} group/card`}>
                            <div>
                              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4 text-blue-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477-4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                              </div>
                              <h4 className={`text-[14px] font-black text-slate-900 leading-tight mb-2 group-hover/card:text-blue-600 ${fluidTransition}`}>{courseLink.title}</h4>
                              <p className="text-[11px] font-medium text-slate-500 leading-relaxed">{courseLink.desc}</p>
                            </div>
                            <div className="mt-4 flex items-center gap-1.5 text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                              Explore <svg className={`w-3.5 h-3.5 group-hover/card:translate-x-1.5 ${fluidTransition}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </div>
                          </Link>
                        ))}
                      </div>
                      
                      <div className="w-2/3 grid grid-cols-2 gap-3 content-stretch">
                        {nav.items.filter(item => !item.isCourseLink).map((link, idx) => (
                          <Link key={idx} href={link.href} onClick={() => setActiveDropdown(null)} className={`flex flex-col justify-between h-full p-5 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md hover:scale-[1.02] hover:bg-slate-50/80 ${fluidTransition} group/link`}>
                            <div>
                              <h5 className={`text-[13px] font-black text-slate-800 mb-1.5 group-hover/link:text-blue-600 ${fluidTransition}`}>{link.title}</h5>
                              <p className="text-[11px] font-medium text-slate-500 leading-relaxed">{link.desc}</p>
                            </div>
                            <div className={`mt-4 flex items-center gap-1.5 text-[11px] font-bold text-blue-600 uppercase tracking-wider opacity-0 group-hover/link:opacity-100 ${fluidTransition}`}>
                              Explore <svg className={`w-3.5 h-3.5 group-hover/link:translate-x-1.5 ${fluidTransition}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </div>
                          </Link>
                        ))}
                      </div>

                    </div>
                  </div>
                )}
              </div>
            ))}
            
          </div>

          {/* ========================================= */}
          {/* RIGHT: SEARCH BAR & ACTION BUTTONS */}
          {/* ========================================= */}
          <div className="flex items-center gap-3 xl:gap-5 shrink-0">
            
            {/* SEARCH BAR */}
            <div className="relative w-[180px] xl:w-[260px] hidden lg:block shrink-0" ref={searchRef}>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
                className={`block w-full pl-10 pr-4 py-2.5 border-2 border-slate-200 rounded-full text-[12px] xl:text-[13px] font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:shadow-sm bg-slate-50 focus:bg-white ${fluidTransition}`} 
                placeholder="Search courses..." 
              />

              {/* SEARCH DROPDOWN */}
              {isSearchOpen && (
                <div className="absolute top-[calc(100%+0.5rem)] right-0 w-[500px] bg-white rounded-3xl shadow-[0_24px_80px_-12px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden z-50 flex flex-col max-h-[500px] animate-in fade-in zoom-in-[0.98] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] origin-top-right">
                  {searchResults.length > 0 ? (
                    <div className="overflow-y-auto custom-scrollbar p-3 space-y-2">
                      {searchResults.map(course => {
                        return (
                          <div key={course.id} className={`flex items-start gap-4 p-3 hover:bg-slate-50 rounded-2xl group border border-transparent hover:border-slate-100 ${fluidTransition}`}>
                            <div className="w-24 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-slate-200 shadow-sm relative flex items-center justify-center">
                              {course.displayImage ? (
                                <img src={course.displayImage} alt={course.title} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100">
                                  <ImagePlaceholderIcon />
                                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">No Image</span>
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col h-full py-0.5">
                              <h4 className={`text-sm font-black text-slate-900 truncate group-hover:text-blue-600 ${fluidTransition}`}>{course.title}</h4>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold text-slate-500 mt-1 mb-auto">
                                {course.sessions > 0 && <span className="flex items-center gap-1 text-slate-600"><LayersIcon /> {course.sessions} Sessions</span>}
                                {course.totalVideos > 0 && <span className="flex items-center gap-1 text-slate-600"><PlayCircleIcon /> {course.totalVideos} Videos</span>}
                                {course.days && <span className="flex items-center gap-1 text-slate-600"><ClockIcon /> {course.days} {String(course.days).toLowerCase().includes('day') ? '' : 'Days'}</span>}
                              </div>
                              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-black text-slate-900">
                                    {course.activePrice && String(course.activePrice) !== "0" && String(course.activePrice).toLowerCase() !== "free" ? `₹${course.activePrice}` : 'Free Course'}
                                  </span>
                                  {course.originalPrice && String(course.originalPrice) !== String(course.activePrice) && (
                                    <span className="line-through text-xs font-bold text-slate-400">₹{course.originalPrice}</span>
                                  )}
                                </div>
                                <Link href={`/courses/${course.id}`} onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }} className={`shrink-0 bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white ${fluidTransition}`}>
                                  View
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-slate-100">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                      </div>
                      <p className="text-[15px] font-black text-slate-900 mb-1">No results found</p>
                      <p className="text-xs font-medium text-slate-500">We couldn't find any courses matching "{searchQuery}".</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-2 xl:gap-3 shrink-0">
              <Link href="/login" className={`px-4 py-2.5 xl:px-5 rounded-xl font-bold text-[12px] xl:text-[14px] text-white bg-slate-800 hover:bg-slate-900 hover:shadow-md hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${fluidTransition}`}>
                <svg className="w-3.5 h-3.5 opacity-70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
                LMS Login
              </Link>

              <Link href="/verify-certificate" className={`px-4 py-2.5 xl:px-5 rounded-xl font-bold text-[12px] xl:text-[14px] text-white bg-emerald-600 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/20 hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${fluidTransition}`}>
                <svg className="w-3.5 h-3.5 opacity-70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Verify Certificate
              </Link>
            </div>

          </div>
        </div>
      </nav>

      {/* 2. DYNAMIC INFINITE SCROLLING BANNER */}
      <GlobalBanner />
      
    </header>
  );
}