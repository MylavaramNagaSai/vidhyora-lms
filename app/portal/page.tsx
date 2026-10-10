"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, onSnapshot } from 'firebase/firestore';

// Your existing components
import WelcomeHeader from './components/portal/WelcomeHeader';
import ActiveCourseCard from './components/portal/ActiveCourseCard';
import QuickActionCards from './components/portal/QuickActionCards';
import NextLiveClass from './components/portal/NextLiveClass';
import SupportWidget from './components/portal/SupportWidget';

// Icons
const LockIconLg = () => (<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300 mb-4 mx-auto"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);
const LockIconSm = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);

export default function StudentPortal() {
  const router = useRouter();
  
  const [assignedCourses, setAssignedCourses] = useState<any[]>([]);
  const [availableCourses, setAvailableCourses] = useState<any[]>([]);
  const [loggedInEmail, setLoggedInEmail] = useState("");
  
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    let unsubscribe = () => {};

    const checkAuthAndFetchData = async () => {
      try {
        const authRes = await fetch('/api/auth/me'); 
        if (!authRes.ok) return router.push('/login');

        const authData = await authRes.json();
        const email = authData.email; 

        if (!email) return router.push('/login');

        setLoggedInEmail(email);

        const studentQuery = query(collection(db, 'lms_students'), where('email', '==', email));
        const studentSnap = await getDocs(studentQuery);

        if (studentSnap.empty) {
          setIsLoading(false);
          setIsCheckingAuth(false);
          return; 
        }

        const studentData = studentSnap.docs[0].data();
        setStudentName(studentData.studentName?.split(' ')[0] || "Student");

        const accessType = studentData.accessType;
        const allowedCourses = studentData.specificCourses || [];
        const isRevoked = studentData.status === 'Revoked';

        if (isRevoked) {
          setIsLoading(false);
          setIsCheckingAuth(false);
          return; 
        }

        setIsCheckingAuth(false);

        unsubscribe = onSnapshot(collection(db, 'courses'), (coursesSnap) => {
          const myAuthorizedCourses: any[] = [];
          const myLockedCourses: any[] = []; 

          coursesSnap.forEach(doc => {
            const course = { id: doc.id, ...doc.data() } as any;
            const courseTitle = course.title || course.name;
            
            if (accessType === 'Full Platform Bundle' || allowedCourses.includes(courseTitle)) {
              myAuthorizedCourses.push(course);
            } else {
              myLockedCourses.push(course);
            }
          });

          setAssignedCourses(myAuthorizedCourses);
          setAvailableCourses(myLockedCourses);
          setIsLoading(false);
        });

      } catch (error) {
        console.error("Auth or Data Fetch Error:", error);
        router.push('/login'); 
      }
    };

    checkAuthAndFetchData();
    return () => unsubscribe();
  }, [router]);

  if (isCheckingAuth || isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Authenticating & Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="max-w-[1400px] mx-auto px-6 py-12 bg-slate-50 min-h-screen relative">
      <WelcomeHeader studentName={studentName} />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (Content) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* SECTION 1: ENROLLED COURSES */}
          <div>
            <h2 className="text-lg font-black text-slate-900 mb-4 uppercase tracking-wide flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Your Enrolled Tracks
            </h2>
            <div className="space-y-6">
              {assignedCourses.length > 0 ? (
                assignedCourses.map((course, idx) => (
                  <ActiveCourseCard key={course.id} course={course} isFirst={idx === 0} studentEmail={loggedInEmail} />
                ))
              ) : (
                <div className="bg-white border border-slate-200 rounded-3xl p-12 shadow-sm text-center flex flex-col items-center justify-center">
                  <LockIconLg />
                  <h3 className="text-xl font-black text-slate-900 mb-2">No Active Courses</h3>
                  <p className="text-slate-500 font-medium max-w-md">Your account does not currently have access to any published training modules.</p>
                </div>
              )}
            </div>
          </div>

          <QuickActionCards />

          {/* SECTION 2: AVAILABLE / LOCKED COURSES */}
          {availableCourses.length > 0 && (
            <div className="pt-4 border-t border-slate-200">
              <h2 className="text-lg font-black text-slate-400 mb-4 uppercase tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-300"></span> Available to Unlock
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {availableCourses.map((course) => {
                  const hasFlashSale = course.rightNowValidUntil && new Date(course.rightNowValidUntil).getTime() > Date.now();
                  const displayPrice = hasFlashSale ? course.rightNowPrice : course.price;

                  return (
                    <div key={course.id} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col relative overflow-hidden group hover:shadow-md transition-all hover:border-blue-300">
                      
                      {/* Direct Link to dedicated Explore Page */}
                      <Link href={`/portal/explore/${course.id}`} className="cursor-pointer block">
                        <div className="w-full aspect-[16/10] bg-slate-100 rounded-2xl overflow-hidden relative shadow-inner mb-4 border border-slate-100">
                          {course.imageUrl || course.coverImage || course.thumbnail ? (
                            <img src={course.imageUrl || course.coverImage || course.thumbnail} alt={course.title} className="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                          ) : (
                            <div className="absolute inset-0 bg-slate-200"></div>
                          )}
                          <div className="absolute inset-0 bg-slate-900/5 flex items-center justify-center">
                            <div className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                              <LockIconSm />
                            </div>
                          </div>
                          {course.category && (
                            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider text-slate-700 shadow-sm">
                              {course.category}
                            </div>
                          )}
                        </div>
                        
                        <h3 className="text-lg font-black text-slate-800 mb-1 leading-tight group-hover:text-blue-600 transition-colors">
                          {course.title || course.name}
                        </h3>
                      </Link>
                      
                      <p className="text-xs font-bold text-slate-400 mb-4 line-clamp-2">
                        {course.subtitle || course.description || `${course.level || 'All Levels'}`}
                      </p>
                      
                      {/* Pricing and Unlock Action */}
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-end justify-between">
                        <div>
                          {hasFlashSale && <span className="text-[9px] font-black text-orange-600 uppercase tracking-wider block mb-0.5 animate-pulse">Flash Sale Active</span>}
                          <div className="text-xl font-black text-slate-900 flex items-baseline gap-2">
                            ₹{displayPrice || 0}
                            {course.originalPrice > displayPrice && <span className="text-[10px] font-bold text-slate-400 line-through">₹{course.originalPrice}</span>}
                          </div>
                        </div>
                        <Link 
                          href={`/portal/explore/${course.id}`}
                          className="px-5 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-sm text-center inline-block"
                        >
                          View Course
                        </Link>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        
        {/* Right Column (Sidebar) */}
        <div className="lg:col-span-4 space-y-6">
          <NextLiveClass />
          <SupportWidget />
        </div>
      </div>
    </main>
  );
}