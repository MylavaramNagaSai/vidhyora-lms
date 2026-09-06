"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

// --- Icons ---
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400 mb-3">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

export default function CompletedCoursesPage() {
  const router = useRouter();
  const [completedCourses, setCompletedCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCompletedData = async () => {
      try {
        const authRes = await fetch('/api/auth/me'); 
        if (!authRes.ok) {
          router.push('/login');
          return;
        }

        const authData = await authRes.json();
        const loggedInEmail = authData.email; 

        if (!loggedInEmail) {
          router.push('/login');
          return;
        }

        // Fetch the student's completed courses from Firestore
        // Note: Assuming you save completed course data in a 'student_certificates' or similar collection.
        // You can adjust the collection name to match your exact database structure.
        const certQuery = query(collection(db, 'student_certificates'), where('email', '==', loggedInEmail));
        const certSnap = await getDocs(certQuery);

        const fetchedCertificates = certSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setCompletedCourses(fetchedCertificates);
      } catch (error) {
        console.error("Error fetching completed courses:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCompletedData();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-12 bg-slate-50 min-h-screen">
      
      {/* Navigation & Header */}
      <Link href="/portal" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors mb-8">
        <ArrowLeftIcon /> Back to Dashboard
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Completed Courses & Certificates</h1>
        <p className="text-slate-500 font-medium mt-2">View your overall performance and download your verified credentials.</p>
      </div>

      {/* Completed Courses Grid */}
      {completedCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {completedCourses.map((course) => (
            <div key={course.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
              
              <StarIcon />
              
              <h3 className="text-lg font-black text-slate-900 mb-1 leading-tight">
                {course.courseName}
              </h3>
              <p className="text-xs font-bold text-slate-400 mb-6">
                Completed on {new Date(course.completionDate).toLocaleDateString()}
              </p>
              
              {/* Score Display */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-6 mt-auto">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Final Score</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-black text-emerald-600 leading-none">{course.percentage}%</span>
                  <span className="text-sm font-bold text-emerald-600/70 mb-1">Passed</span>
                </div>
              </div>

              {/* PDF Download Button */}
              {course.certificatePdfUrl ? (
                <a 
                  href={course.certificatePdfUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-xl font-bold text-sm transition-colors"
                >
                  <DownloadIcon /> View Certificate
                </a>
              ) : (
                <button disabled className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-400 rounded-xl font-bold text-sm cursor-not-allowed">
                  Certificate Generating...
                </button>
              )}

            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-slate-200 rounded-3xl p-16 shadow-sm text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="M22 8.5V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10l8 5.5z"></path><path d="M16 2v6h6"></path><circle cx="12" cy="14" r="3"></circle></svg>
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">No Courses Completed Yet</h3>
          <p className="text-slate-500 font-medium">Keep progressing through your enrolled tracks. Once you pass a course and its checkpoint exams, your score and certificate will appear here.</p>
        </div>
      )}
    </main>
  );
}