"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// --- Premium SVG Icons ---
const PlayIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-white"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const UserIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);
const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>);
const CloseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

// Mock Data for Demo Classes
// Replace 'youtubeId' with your actual YouTube video IDs
const DEMO_CLASSES = [
  {
    id: "demo-1",
    title: "Mastery In Generative AI",
    instructor: "Kalyani P Founder & CEO",
    duration: "1 Hour 46 Mins",
    category: "Generative AI",
    thumbnail: "/demovideoimg.jpeg", 
    youtubeId: "wRm0WkPXN1w", 
  },
  {
    id: "demo-2",
    title: "Building Real-World Apps with Applied RAG",
    instructor: "Vidhyora Expert Faculty",
    duration: "55 mins",
    category: "Applied RAG",
    thumbnail: "/imgg1.jpeg",
    youtubeId: "jNQXAC9IggVRw", 
  },
  {
    id: "demo-3",
    title: "Essential Soft Skills for Tech Interviews",
    instructor: "Vidhyora Career Team",
    duration: "30 mins",
    category: "Soft Skills",
    thumbnail: "/imgg1.jpeg",
    youtubeId: "jNQXAggC9IVRw", 
  },
  {
    id: "demo-4",
    title: "AI Mastery: Prompt Engineering Secrets",
    instructor: "Vidhyora Expert Faculty",
    duration: "40 mins",
    category: "AI Mastery",
    thumbnail: "/imgg1.jpeg",
    youtubeId: "jNQXggAC9IVRw", 
  }
];

export default function DemoClassesPage() {
  const router = useRouter();
  const [activeVideo, setActiveVideo] = useState<any>(null);

  return (
    <main className="min-h-screen bg-slate-50 pt-12 pb-24">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8">
        
        {/* Navigation & Header */}
        <button 
          onClick={() => router.back()} 
          className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 mb-8 transition-colors"
        >
          <div className="group-hover:-translate-x-1 transition-transform duration-300"><ArrowLeftIcon /></div>
          Back to Home
        </button>

        <div className="mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-100 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">Free Preview</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
            Watch Demo Classes
          </h1>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Experience our premium teaching methodology. Watch these free sessions to see exactly how Vidhyora can accelerate your career in tech.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEMO_CLASSES.map((cls) => (
            <div 
              key={cls.id} 
              onClick={() => setActiveVideo(cls)}
              className="group bg-white rounded-3xl p-4 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Thumbnail Container */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 mb-5">
                <Image 
                  src={cls.thumbnail} 
                  alt={cls.title}
                  fill
                  className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-blue-600/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg shadow-blue-900/50 group-hover:scale-110 transition-transform duration-300">
                    <div className="ml-1"><PlayIcon /></div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                  <span className="text-xs font-bold text-white tracking-wide">{cls.category}</span>
                </div>
              </div>

              {/* Class Details */}
              <div className="px-2 pb-2 flex-1 flex flex-col">
                <h3 className="text-xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {cls.title}
                </h3>
                
                <div className="mt-auto flex items-center justify-between text-slate-500 font-medium">
                  <div className="flex items-center gap-2">
                    <div className="text-blue-500"><UserIcon /></div>
                    <span className="text-sm">{cls.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-emerald-500"><ClockIcon /></div>
                    <span className="text-sm">{cls.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======================================================= */}
      {/* VIDEO PLAYER MODAL                                      */}
      {/* ======================================================= */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Dark blurred background */}
          <div 
            className="absolute inset-0 bg-slate-900/90 backdrop-blur-md cursor-pointer" 
            onClick={() => setActiveVideo(null)}
          ></div>
          
          {/* Video Container */}
          <div className="relative w-full max-w-5xl bg-black rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            
            {/* Modal Header (Title & Close Button) */}
            <div className="absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-start z-10 pointer-events-none">
              <h3 className="text-white font-bold text-lg drop-shadow-md pr-8">{activeVideo.title}</h3>
              <button 
                onClick={() => setActiveVideo(null)} 
                className="pointer-events-auto w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            
            {/* 16:9 Aspect Ratio Container for YouTube Embed */}
            <div className="relative w-full pt-[56.25%]">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              ></iframe>
            </div>
            
          </div>
        </div>
      )}
    </main>
  );
}