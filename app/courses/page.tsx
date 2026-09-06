"use client";
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-amber-400">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-slate-400">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const ZapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-orange-500">
    <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function ExploreCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(Date.now());
  
  // CATEGORY FILTER STATE
  const [activeCategory, setActiveCategory] = useState('All');

  // Flash Sale Timer
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch all live courses from API
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const res = await fetch('/api/courses');
        const data = await res.json();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  // Timer math
  const getCountdown = (targetDateString: string) => {
    if (!targetDateString) return null;
    const diff = new Date(targetDateString).getTime() - currentTime;
    if (diff <= 0) return null; 
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return `${h}h ${m}m ${s}s`;
  };

  // DYNAMICALLY EXTRACT CATEGORIES FROM DATABASE
  const availableCategories = ['All', ...Array.from(new Set(courses.map(c => c.category).filter(Boolean)))];
  
  // FILTER THE COURSES BASED ON THE CLICKED CATEGORY PILL
  const filteredCourses = activeCategory === 'All' 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  return (
    <main className="min-h-screen bg-white pb-24">
      
      {/* HEADER & DYNAMIC CATEGORY FILTERS */}
      <section className="max-w-[1400px] mx-auto px-6 pt-16 pb-8">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-8">
          Explore the Catalog
        </h1>

        {/* Udemy-Style Category Pills */}
        {!isLoading && courses.length > 0 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {availableCategories.map(cat => (
              <button
                key={cat as string}
                onClick={() => setActiveCategory(cat as string)}
                className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                {cat as string}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* COURSE GRID */}
      <section className="max-w-[1400px] mx-auto px-6">
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500 font-bold text-sm">Loading courses...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course) => {
              const countdown = getCountdown(course.rightNowValidUntil);
              const isFlashSaleActive = countdown !== null;
              const displayPrice = isFlashSaleActive ? course.rightNowPrice : course.price;

              return (
                <Link 
                  href={`/courses/${course.id}`} 
                  key={course.id} 
                  className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:border-blue-300 transition-all duration-300 h-full hover:-translate-y-1"
                >
                  
                  {/* Top Image Area */}
                  <div className="w-full aspect-[16/9] relative bg-slate-100 overflow-hidden border-b border-slate-100">
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-bold text-lg bg-slate-50">Vidhyora</div>
                    )}
                    
                    {/* Floating Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2 items-start">
                      {isFlashSaleActive && (
                        <div className="bg-white/95 backdrop-blur px-2 py-1 rounded text-[10px] font-black text-slate-800 shadow flex items-center gap-1 uppercase tracking-wider">
                           <ZapIcon /> Sale Ends Soon
                        </div>
                      )}
                      {course.badge && (
                        <div className="bg-yellow-400 px-2 py-1 rounded text-[10px] font-black text-yellow-950 shadow uppercase tracking-wider">
                          {course.badge}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body Content Area */}
                  <div className="p-5 flex flex-col flex-1">
                    
                    {/* Category Label */}
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">
                      {course.category || 'Professional Certificate'}
                    </p>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    
                    {/* Instructor */}
                    <p className="text-xs text-slate-500 mb-3 line-clamp-1">
                      {course.instructorName || 'Vidhyora Experts'}
                    </p>

                    {/* Stats Row */}
                    <div className="flex items-center gap-3 mb-4 mt-auto">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-slate-800">4.8</span>
                        <StarIcon />
                      </div>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <ClockIcon /> {course.level || 'Beginner'}
                      </div>
                    </div>

                    {/* Pricing Block & View Course Button */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex flex-col">
                        {isFlashSaleActive && (
                           <span className="text-[10px] font-bold text-orange-600 mb-0.5">
                             Ends in {countdown}
                           </span>
                        )}
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-slate-900">₹{displayPrice}</span>
                          {isFlashSaleActive && course.price > course.rightNowPrice && (
                             <span className="text-xs font-medium text-slate-400 line-through">₹{course.price}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-xs font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        View <ArrowRightIcon />
                      </div>
                    </div>

                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Empty State if a category has no courses */}
        {!isLoading && filteredCourses.length === 0 && (
          <div className="text-center py-24 bg-slate-50 rounded-3xl border border-slate-200">
            <h3 className="text-2xl font-black text-slate-900 mb-2">No courses found</h3>
            <p className="text-slate-500 font-medium">Check back soon as we add more content to this category!</p>
            <button onClick={() => setActiveCategory('All')} className="mt-6 text-blue-600 font-bold hover:underline">
              View all courses
            </button>
          </div>
        )}

      </section>

      {/* PROMO BANNER AT BOTTOM */}
      {!isLoading && courses.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-6 mt-16">
          <div className="w-full bg-blue-600 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-xl font-black text-white tracking-tight">Vidhyora</span>
                <span className="bg-white text-blue-600 px-2 py-0.5 rounded text-xs font-black uppercase tracking-wider">Pro</span>
              </div>
              <h3 className="text-white text-lg md:text-xl font-bold mb-1">Unlock all elite tech courses with one subscription.</h3>
              <p className="text-blue-100 text-sm">Start your free 7-day trial today.</p>
            </div>
            
            <button className="relative z-10 bg-white text-blue-600 px-6 py-3 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg shadow-blue-900/20">
              Start 7-day free trial &rarr;
            </button>
          </div>
        </section>
      )}

    </main>
  );
}