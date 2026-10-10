"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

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

export default function CentralCourseHub() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Most Popular");
  
  // Real-time ticker for Flash Sales
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("/api/courses");
        const data = await res.json();
        setCourses(data);
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const getCountdown = (targetDateString: string) => {
    if (!targetDateString) return null;
    const target = new Date(targetDateString).getTime();
    const diff = target - currentTime;
    
    if (diff <= 0) return null; 

    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);
    
    return `${h}h ${m}m ${s}s`;
  };

  const tabs = ["Upcoming", "Most Popular", "Trending", "Discounted"];

  const displayCourses = courses.filter((course) => {
    const isFlashSaleActive = getCountdown(course.rightNowValidUntil) !== null;
    
    if (activeTab === "Most Popular") return course.badge === "Most Popular" || course.badge === "New";
    if (activeTab === "Trending") return course.badge === "Trending" || course.badge === "Filling Fast";
    if (activeTab === "Discounted") return course.originalPrice > course.price || course.badge === "Discounted" || isFlashSaleActive;
    if (activeTab === "Upcoming") return course.badge === "Upcoming" || course.badge === "New";
    return true;
  });

  const finalCourses = displayCourses.length > 0 ? displayCourses : courses;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      
      {/* HEADER & PILL TABS */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Central Course Hub</h2>
          <p className="text-slate-500 font-medium mt-2">Browse structured syllabus tracks with live batch indicators and date locks.</p>
        </div>
        
        {/* Premium Pill Tabs matching Explore page */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 border ${
                activeTab === tab
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* COURSE GRID */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 font-bold text-sm">Loading courses...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {finalCourses.map((course) => {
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
                  
                  {/* Left Floating Badges */}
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

                  {/* Right Floating Badge (Seats Left) */}
                  {course.seatsLeft > 0 && (
                    <div className="absolute top-3 right-3">
                      <span className="bg-red-50/95 backdrop-blur px-2 py-1 rounded text-[10px] font-black text-red-600 shadow border border-red-200/50 flex items-center gap-1.5 uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        {course.seatsLeft} Seats Left
                      </span>
                    </div>
                  )}
                </div>

                {/* Body Content Area */}
                <div className="p-5 flex flex-col flex-1">
                  
                  {/* Category Label */}
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 line-clamp-1">
                    {course.category || 'Professional Certificate'}
                  </p>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  
                  {/* Syllabus / Brief */}
                  <p className="text-xs text-slate-500 mb-3 line-clamp-1">
                    <span className="font-bold text-slate-700">Syllabus:</span> {course.brief && course.brief[0] ? course.brief[0] : 'Comprehensive Track + Certificate'}
                  </p>

                  {/* Stats Row */}
                  <div className="flex items-center gap-3 mb-4 mt-auto">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-bold text-slate-800">4.8</span>
                      <StarIcon />
                    </div>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <ClockIcon /> {course.level || 'Beginner Level'}
                    </div>
                  </div>

                  {/* Pricing Block & Enroll Button */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-col">
                      {isFlashSaleActive && (
                         <span className="text-[10px] font-bold text-orange-600 mb-0.5">
                           Ends in {countdown}
                         </span>
                      )}
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-slate-900">₹{displayPrice}</span>
                        {/* Strikethrough Logic */}
                        {isFlashSaleActive && course.price > course.rightNowPrice && (
                           <span className="text-xs font-medium text-slate-400 line-through">₹{course.price}</span>
                        )}
                        {!isFlashSaleActive && course.originalPrice > course.price && (
                           <span className="text-xs font-medium text-slate-400 line-through">₹{course.originalPrice}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center gap-1.5 bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm">
                      Enroll <ArrowRightIcon />
                    </div>
                  </div>

                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Empty State Fallback */}
      {!loading && finalCourses.length === 0 && (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300 mt-8">
          <h3 className="text-xl font-bold text-slate-900 mb-2">No Courses Available</h3>
          <p className="text-slate-500 font-medium">There are currently no courses matching this category.</p>
        </div>
      )}
    </div>
  );
}