"use client";
import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>);
const CheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 mt-0.5 shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>);

export default function ExploreCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const courseId = unwrappedParams.id;
  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseRef = doc(db, 'courses', courseId);
        const courseSnap = await getDoc(courseRef);
        
        if (courseSnap.exists()) {
          setCourse({ id: courseSnap.id, ...courseSnap.data() });
        } else {
          router.push('/portal'); // If course doesn't exist, go back
        }
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourse();
  }, [courseId, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Loading Course Details...</p>
        </div>
      </div>
    );
  }

  if (!course) return null;

  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      
      {/* Top Navigation */}
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        <Link href="/portal" className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-900 transition-colors w-fit">
          <ArrowLeftIcon /> Back to Dashboard
        </Link>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Cinematic Header */}
        <div className="relative w-full h-64 sm:h-80 md:h-96 bg-slate-900 rounded-3xl overflow-hidden shadow-xl mb-10">
          {course.imageUrl || course.coverImage || course.thumbnail ? (
            <img src={course.imageUrl || course.coverImage || course.thumbnail} alt={course.title} className="w-full h-full object-cover opacity-60" />
          ) : (
            <div className="w-full h-full bg-slate-800"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
          
          <div className="absolute bottom-8 left-8 right-8 lg:left-12 lg:right-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider shadow-sm">
                {course.category || 'General'}
              </span>
              <span className="bg-white/20 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider">
                {course.level || 'All Levels'}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              {course.title || course.name}
            </h1>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Details & Syllabus */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Description */}
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">About this Track</h3>
              <p className="text-base font-medium text-slate-600 leading-relaxed whitespace-pre-wrap">
                {course.description || course.subtitle || "No detailed description is available for this course yet."}
              </p>
            </div>
            
            {/* What you'll learn */}
            {course.brief && course.brief.length > 0 && course.brief[0] !== '' && (
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">What you'll learn</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.brief.map((item: string, idx: number) => (
                    <div key={idx} className="flex gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                      <CheckIcon />
                      <span className="text-sm font-bold text-slate-700 leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modules / Syllabus */}
            {course.modules && course.modules.length > 0 && course.modules[0].title !== '' && (
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Syllabus Overview</h3>
                <div className="space-y-4">
                  {course.modules.map((mod: any, idx: number) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                      <h4 className="text-base font-black text-slate-900 mb-2">Module {idx + 1}: {mod.title}</h4>
                      <p className="text-sm font-medium text-slate-500 leading-relaxed">{mod.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </div>

          {/* Right Column: Sticky Action Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl sticky top-8">
              
              <div className="mb-8 pb-6 border-b border-slate-100">
                <div className="text-5xl font-black text-slate-900 flex items-baseline gap-2 mb-2">
                   ₹{course.rightNowValidUntil && new Date(course.rightNowValidUntil).getTime() > Date.now() ? course.rightNowPrice : course.price || 0}
                </div>
                {(course.originalPrice > (course.price || 0)) && (
                  <div className="text-sm font-bold text-slate-400 line-through">MRP: ₹{course.originalPrice}</div>
                )}
              </div>
              
              <div className="space-y-5 mb-8">
                 <div className="flex justify-between text-sm border-b border-slate-50 pb-3">
                   <span className="font-bold text-slate-400 uppercase tracking-wider">Instructor</span>
                   <span className="font-black text-slate-800">{course.instructorName || 'Vidhyora Experts'}</span>
                 </div>
                 <div className="flex justify-between text-sm border-b border-slate-50 pb-3">
                   <span className="font-bold text-slate-400 uppercase tracking-wider">Time</span>
                   <span className="font-black text-slate-800">{course.timeCommitment || 'Self-paced'}</span>
                 </div>
                 <div className="flex justify-between text-sm pb-1">
                   <span className="font-bold text-slate-400 uppercase tracking-wider">Access</span>
                   <span className="font-black text-slate-800">Lifetime</span>
                 </div>
              </div>

              <button 
                onClick={() => alert("Payment gateway integration pending.")} 
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm uppercase tracking-widest rounded-xl transition-all shadow-md shadow-blue-600/20"
              >
                Request Access
              </button>
              <p className="text-center text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-widest">
                Secure 256-bit Checkout
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}