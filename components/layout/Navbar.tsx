"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import GlobalBanner from '@/components/GlobalBanner';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

// --- Premium Icons for Dropdown ---
const PlayCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="10 8 16 12 10 16 10 8"></polygon>
  </svg>
);

const LayersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-500 shrink-0">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 12 12 17 22 12"></polyline>
    <polyline points="2 17 12 22 22 17"></polyline>
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const ImagePlaceholderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" className="text-slate-300 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [allCourses, setAllCourses] = useState<any[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Helper to normalize strings for robust matching across collections
  const normalize = (str: string) => (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  // 1. DUAL FETCH & FUZZY MERGE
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

          // Fuzzy search matching by normalized name or document ID
          const matchedVault: any = mediaVaults.find((v: any) => 
            v.vaultId === course.id || 
            normalize(v.name) === normTitle ||
            normTitle.includes(normalize(v.name)) ||
            normalize(v.name).includes(normTitle)
          );

          // Resolve active sale price vs regular price
          const activePrice = course.salePrice || course.discountPrice || course.discountedPrice || course.offerPrice || course.price;
          const hasDiscount = (course.salePrice || course.discountPrice || course.discountedPrice || course.offerPrice) && (course.originalPrice || course.price);
          const originalPrice = hasDiscount ? (course.originalPrice || course.price) : null;

          // Resolve Sessions & Videos safely (checking both databases)
          const sessions = matchedVault?.sessions || course.sessions || course.chapters || course.totalSessions || 0;
          const totalVideos = matchedVault?.totalVideos || matchedVault?.videos?.length || course.totalVideos || course.videos?.length || 0;
          const days = matchedVault?.days || course.days || course.duration || null;
          const level = course.level || course.difficulty || null;

          // Resolve Thumbnail from all possible fields
          const displayImage = course.thumbnail || course.imageUrl || course.image || course.coverImage || matchedVault?.thumbnail || null;

          return {
            ...course,
            title: courseTitle,
            activePrice,
            originalPrice,
            sessions: Number(sessions) || 0,
            totalVideos: Number(totalVideos) || 0,
            days,
            level,
            displayImage,
          };
        }).filter((c: any) => c.status !== 'Draft');

        setAllCourses(mergedCourses);
      } catch (error) {
        console.error("Error syncing courses for search:", error);
      }
    };
    
    fetchAndMergeCourses();
  }, []);

  // 2. Filter courses dynamically when the user types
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

  // 3. Close dropdown when clicking outside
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
    <header className="sticky top-0 z-50 flex flex-col shadow-md">
      
      {/* 1. MAIN NAVBAR */}
      <nav className="bg-white py-5 border-b border-slate-200 relative z-20">
        <div className="w-full px-4 xl:px-8 flex justify-between items-center max-w-[1800px] mx-auto gap-4">
          
          {/* LEFT: BRAND LOGO */}
          <div className="flex-none">
            <Link href="/" className="text-3xl font-black text-blue-600 tracking-tight">Vidhyora</Link>
          </div>
          
          {/* CENTER: NAVIGATION LINKS */}
          <div className="flex-1 flex justify-center items-center">
            <div className="hidden lg:flex items-center gap-4 xl:gap-7">
              
              <Link href="/" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                Home
              </Link>

              <Link href="/mastery-in-ai" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                AI Mastery
              </Link>

              <Link href="/gen-ai" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                Generative AI
              </Link>

              <Link href="/rag-ai" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
                Applied RAG
              </Link>

              <Link href="/soft-skills" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                Soft Skills
              </Link>

              <Link href="/train-the-trainer" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                Train the Trainer
              </Link>

              <Link href="/charity" className="group flex items-center gap-1.5 text-[13px] xl:text-[14px] text-slate-600 font-bold hover:text-blue-600 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                Social Impact
              </Link>
              
            </div>
          </div>

          {/* RIGHT: SEARCH BAR & ACTION BUTTONS */}
          <div className="flex-none flex items-center gap-4 xl:gap-6">
            
            {/* LIVE FUNCTIONAL SEARCH BAR */}
            <div className="relative w-[240px] xl:w-[300px] hidden xl:block" ref={searchRef}>
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
                className="block w-full pl-11 pr-4 py-2.5 border-2 border-slate-200 rounded-full text-sm font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all bg-slate-50 focus:bg-white" 
                placeholder="Search courses..." 
              />

              {/* ENHANCED SEARCH DROPDOWN RESULTS */}
              {isSearchOpen && (
                <div className="absolute top-full mt-3 right-0 w-[520px] bg-white rounded-2xl shadow-[0_16px_60px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden z-50 flex flex-col max-h-[500px]">
                  {searchResults.length > 0 ? (
                    <div className="overflow-y-auto custom-scrollbar p-3 space-y-2">
                      {searchResults.map(course => {
                        return (
                          <div key={course.id} className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-all group border border-transparent hover:border-slate-100">
                            
                            {/* Course Thumbnail */}
                            <div className="w-28 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-slate-200 shadow-sm relative flex items-center justify-center">
                              {course.displayImage ? (
                                <img src={course.displayImage} alt={course.title} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100">
                                  <ImagePlaceholderIcon />
                                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">No Image</span>
                                </div>
                              )}
                            </div>
                            
                            {/* Course Details */}
                            <div className="flex-1 min-w-0 flex flex-col h-full py-0.5">
                              <h4 className="text-sm font-black text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                                {course.title}
                              </h4>
                              
                              {/* Dynamic Metadata Row (Suppresses zeros) */}
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold text-slate-500 mt-1.5 mb-auto">
                                {course.sessions > 0 && (
                                  <span className="flex items-center gap-1 text-slate-600">
                                    <LayersIcon /> {course.sessions} Sessions
                                  </span>
                                )}
                                {course.totalVideos > 0 && (
                                  <span className="flex items-center gap-1 text-slate-600">
                                    <PlayCircleIcon /> {course.totalVideos} Videos
                                  </span>
                                )}
                                {course.days && (
                                  <span className="flex items-center gap-1 text-slate-600">
                                    <ClockIcon /> {course.days} {String(course.days).toLowerCase().includes('day') ? '' : 'Days'}
                                  </span>
                                )}
                                {course.level && course.sessions === 0 && course.totalVideos === 0 && (
                                  <span className="text-slate-500 font-bold bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                                    {course.level}
                                  </span>
                                )}
                              </div>
                              
                              {/* Bottom Row: Active Price (with Strikethrough for Discounts) */}
                              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-black text-slate-900">
                                    {course.activePrice && String(course.activePrice) !== "0" && String(course.activePrice).toLowerCase() !== "free"
                                      ? `₹${course.activePrice}`
                                      : 'Free Course'}
                                  </span>
                                  {course.originalPrice && String(course.originalPrice) !== String(course.activePrice) && (
                                    <span className="line-through text-xs font-bold text-slate-400">
                                      ₹{course.originalPrice}
                                    </span>
                                  )}
                                </div>
                                
                                <Link 
                                  href={`/courses/${course.id}`} 
                                  onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                                  className="shrink-0 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-colors"
                                >
                                  View Course
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                      <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                        <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                      </div>
                      <p className="text-base font-black text-slate-900 mb-1">No results found</p>
                      <p className="text-sm font-medium text-slate-500">We couldn't find any published courses matching "{searchQuery}".</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Link href="/login" className="px-5 py-2.5 rounded-lg font-bold text-[14px] text-white bg-slate-800 hover:bg-slate-900 transition-all shadow-sm border border-transparent whitespace-nowrap flex items-center gap-2">
                <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
                LMS Login
              </Link>

              <Link href="/verify-certificate" className="px-5 py-2.5 rounded-lg font-bold text-[14px] text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-sm border border-transparent whitespace-nowrap flex items-center gap-2">
                <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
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