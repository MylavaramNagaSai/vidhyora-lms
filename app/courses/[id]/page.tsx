"use client";
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

// --- Coursera-Style SVG Icons ---
const CheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-slate-800 shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>);
const StarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-600"><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" /></svg>);
const SignalIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-slate-600 mb-1"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-slate-600 mb-1"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const DegreeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-slate-600 mb-1"><rect x="3" y="8" width="18" height="12" rx="2" ry="2"></rect><path d="M7 8v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"></path></svg>);

export default function CourseDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [course, setCourse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(Date.now());
  
  const [activeTab, setActiveTab] = useState<'About' | 'Outcomes' | 'Courses' | 'Testimonials'>('About');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchCourse = async () => {
      if (!id) return;
      try {
        const res = await fetch('/api/courses');
        const allCourses = await res.json();
        const foundCourse = allCourses.find((c: any) => c.id === id);
        if (foundCourse) setCourse(foundCourse);
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-12 h-12 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div></div>;
  }
  if (!course) {
    return <div className="min-h-screen flex flex-col items-center justify-center bg-white"><h1 className="text-3xl font-black text-slate-900 mb-2">Course Not Found</h1><Link href="/courses" className="text-blue-600 font-bold hover:underline">&larr; Back to Catalog</Link></div>;
  }

  const targetTime = course.rightNowValidUntil ? new Date(course.rightNowValidUntil).getTime() : 0;
  const isFlashSaleActive = targetTime - currentTime > 0;
  const displayPrice = isFlashSaleActive ? course.rightNowPrice : course.price;
  
  const skillsArray = course.skills ? course.skills.split(',').map((s: string) => s.trim()).filter(Boolean) : [];
  const toolsArray = course.tools ? course.tools.split(',').map((s: string) => s.trim()).filter(Boolean) : [];

  return (
    <main className="min-h-screen bg-white pb-24">
      
      {/* HERO SECTION */}
      <section className="w-full bg-[#f0f4fd] pt-12 pb-24 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="text-sm font-bold text-slate-600 mb-6 flex items-center gap-2"><Link href="/courses" className="hover:underline">Browse</Link><span>›</span><span>{course.category || 'Professional Certificate'}</span></div>
            <div className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-white shadow-sm border border-slate-200 rounded flex items-center justify-center font-black text-blue-600 text-xl">{course.instructorName ? course.instructorName.charAt(0).toUpperCase() : 'V'}</div>
              <span className="font-bold text-slate-700">{course.instructorName || 'Vidhyora Experts'}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">{course.title}</h1>
            <p className="text-lg text-slate-700 max-w-2xl font-medium">{course.subtitle || (course.brief && course.brief[0])}</p>
            <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
              <span className="font-bold">Instructor:</span> {course.instructorName || 'Vidhyora Experts'}
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ml-2">Top Instructor</span>
            </div>
            <div className="pt-4">
              
              {/* UPDATED MAIN ENROLL LINK */}
              <Link 
                href={`/checkout/${course.id}`}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-bold text-lg transition-colors shadow-md text-center"
              >
                Enroll for ₹{displayPrice}
              </Link>
              
              {isFlashSaleActive && course.price > course.rightNowPrice && <p className="text-sm font-bold text-orange-600 mt-3 flex items-center gap-1.5">Flash Sale active! Original price: <span className="line-through">₹{course.price}</span></p>}
            </div>
          </div>
          <div className="hidden lg:flex w-full lg:w-1/3 justify-end">
             {course.imageUrl && <img src={course.imageUrl} alt={course.title} className="w-full max-w-sm rounded-xl shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500" />}
          </div>
        </div>
      </section>

      {/* OVERLAPPING STATS BAR */}
      <section className="max-w-[1200px] mx-auto px-6 relative z-20 -mt-12">
        <div className="bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-100 p-8 flex flex-col md:flex-row justify-between gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="flex-1 md:px-6 first:px-0"><DegreeIcon /><h4 className="text-lg font-bold text-slate-900 mt-2">{course.level || 'Professional Certificate'}</h4><p className="text-sm text-slate-500 mt-1">Earn a career credential.</p></div>
          <div className="flex-1 md:px-6 pt-6 md:pt-0"><div className="flex items-center gap-1 mb-1 mt-1"><h4 className="text-xl font-bold text-slate-900">4.8</h4><StarIcon /></div><p className="text-sm text-slate-500">from 12,492 reviews.</p></div>
          <div className="flex-1 md:px-6 pt-6 md:pt-0"><SignalIcon /><h4 className="text-lg font-bold text-slate-900 mt-2">{course.level || 'Beginner Level'}</h4><p className="text-sm text-slate-500 mt-1">Recommended experience.</p></div>
          <div className="flex-1 md:px-6 pt-6 md:pt-0 last:pr-0"><ClockIcon /><h4 className="text-lg font-bold text-slate-900 mt-2">Flexible schedule</h4><p className="text-sm text-slate-500 mt-1">{course.timeCommitment || 'Learn at your own pace.'}</p></div>
        </div>
      </section>

      {/* FUNCTIONAL NAV TABS */}
      <div className="border-b border-slate-200 mt-12 sticky top-0 bg-white/95 backdrop-blur-md z-30">
        <div className="max-w-[1200px] mx-auto px-6 flex items-center gap-8">
          {['About', 'Outcomes', 'Courses', 'Testimonials'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-4 border-b-2 font-bold text-sm transition-colors ${
                activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* DYNAMIC CONTENT AREA */}
      <section className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-16 min-h-[500px]">
        <div className="flex-1 space-y-12">
          
          {/* TAB 1: ABOUT */}
          {activeTab === 'About' && (
            <div className="animate-in fade-in duration-300 space-y-12">
              {course.brief && course.brief.length > 0 && course.brief[0] !== "" && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">What you'll learn</h2>
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                    {course.brief.map((point: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-3"><CheckIcon /><p className="text-sm text-slate-700 font-medium">{point}</p></div>
                    ))}
                  </div>
                </div>
              )}
              {skillsArray.length > 0 && (
                <div><h2 className="text-xl font-bold text-slate-900 mb-4">Skills you'll gain</h2><div className="flex flex-wrap gap-2">{skillsArray.map((skill: string, idx: number) => (<span key={idx} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-bold border border-slate-200">{skill}</span>))}</div></div>
              )}
              {toolsArray.length > 0 && (
                <div><h2 className="text-xl font-bold text-slate-900 mb-4">Tools you'll learn</h2><div className="flex flex-wrap gap-2">{toolsArray.map((tool: string, idx: number) => (<span key={idx} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold border border-blue-100">{tool}</span>))}</div></div>
              )}
              <div><h2 className="text-2xl font-bold text-slate-900 mb-4">Details to know</h2><p className="text-slate-700 leading-relaxed font-medium whitespace-pre-wrap">{course.description || "This comprehensive program gives you the skills you need to succeed."}</p></div>
            </div>
          )}

          {/* TAB 2: OUTCOMES */}
          {activeTab === 'Outcomes' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Career Outcomes</h2>
              <p className="text-slate-700 leading-relaxed font-medium whitespace-pre-wrap">{course.outcomes || "Unlock a world of new career opportunities upon completing this certification."}</p>
            </div>
          )}

          {/* TAB 3: COURSES (SYLLABUS) */}
          {activeTab === 'Courses' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Program Syllabus</h2>
              <div className="space-y-6">
                {(course.modules && course.modules.length > 0 && course.modules[0].title !== "") ? (
                  course.modules.map((mod: any, idx: number) => (
                    <div key={idx} className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-md uppercase">Module {idx + 1}</span>
                        <h3 className="text-lg font-bold text-slate-900">{mod.title}</h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 font-medium">Syllabus details will be announced soon.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: TESTIMONIALS */}
          {activeTab === 'Testimonials' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Student Reviews</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(course.testimonials && course.testimonials.length > 0 && course.testimonials[0].name !== "") ? (
                  course.testimonials.map((test: any, idx: number) => (
                    <div key={idx} className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm flex flex-col justify-between">
                      <p className="text-sm text-slate-700 italic mb-6">"{test.text}"</p>
                      <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">{test.name.charAt(0).toUpperCase()}</div>
                        <p className="text-sm font-bold text-slate-900">{test.name}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 font-medium">No reviews posted yet.</p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-80 shrink-0">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 sticky top-32">
            <h3 className="font-bold text-slate-900 mb-4">Advance your career</h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">Earn a recognized credential to prove your skills to employers.</p>
            
            {/* UPDATED SIDEBAR ENROLL LINK */}
            <Link 
              href={`/checkout/${course.id}`}
              className="flex justify-center w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold text-sm shadow-sm transition-colors"
            >
              Enroll for ₹{displayPrice}
            </Link>

          </div>
        </div>

      </section>
    </main>
  );
}