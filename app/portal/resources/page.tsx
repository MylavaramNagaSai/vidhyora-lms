"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

// --- Premium Icons ---
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);

const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const VideoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 shrink-0">
    <polygon points="23 7 16 12 23 17 23 7"></polygon>
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
  </svg>
);

export default function ResourceVaultPage() {
  const router = useRouter();
  const [vaultData, setVaultData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const authRes = await fetch('/api/auth/me'); 
        if (!authRes.ok) return router.push('/login');
        const authData = await authRes.json();

        const studentQuery = query(collection(db, 'lms_students'), where('email', '==', authData.email));
        const studentSnap = await getDocs(studentQuery);

        if (studentSnap.empty || studentSnap.docs[0].data().status === 'Revoked') {
          router.push('/portal');
          return; 
        }

        const studentData = studentSnap.docs[0].data();
        const accessType = studentData.accessType;
        const allowedCourses = studentData.specificCourses || [];

        const vaultsQuery = query(collection(db, 'mediaVaults'), where('status', '==', 'Published'));
        const vaultsSnap = await getDocs(vaultsQuery);

        const extractedVaults: any[] = [];

        vaultsSnap.forEach(doc => {
          const course = doc.data() as any;
          
          if (accessType === 'Full Platform Bundle' || allowedCourses.includes(course.name)) {
            const videosWithResources: any[] = [];

            if (course.videos && Array.isArray(course.videos)) {
              course.videos.forEach((video: any, vIdx: number) => {
                if (video.resources && Array.isArray(video.resources) && video.resources.length > 0) {
                  videosWithResources.push({
                    videoTitle: video.title || `Video ${vIdx + 1}`,
                    resources: video.resources
                  });
                }
              });
            }

            if (videosWithResources.length > 0) {
              extractedVaults.push({
                courseId: doc.id,
                courseName: course.name,
                videos: videosWithResources 
              });
            }
          }
        });

        setVaultData(extractedVaults);

      } catch (error) {
        console.error("Error fetching resources:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResources();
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

      <div className="mb-12 flex items-center gap-4">
        <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center shadow-inner border border-amber-200 shrink-0">
          <FolderIcon />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Resource Vault</h1>
          <p className="text-slate-500 font-medium mt-1">Access all downloadable slides, PDFs, and code files from your enrolled tracks.</p>
        </div>
      </div>

      {/* Render Grouped Resources */}
      {vaultData && vaultData.length > 0 ? (
        <div className="space-y-12">
          {(vaultData || []).map((courseData) => (
            <section key={courseData.courseId} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
              
              <h2 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0"></span>
                {courseData.courseName}
              </h2>

              <div className="space-y-8">
                {/* SAFE MAP: Added || [] to prevent any undefined crashes */}
                {(courseData.videos || []).map((videoGroup: any, vIdx: number) => (
                  <div key={vIdx} className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
                    
                    <div className="flex items-center gap-3 mb-5">
                      <VideoIcon />
                      <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider">
                        {videoGroup.videoTitle}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {/* SAFE MAP: Added || [] to prevent any undefined crashes */}
                      {(videoGroup.resources || []).map((res: any, idx: number) => (
                        <a 
                          key={`${res.id}-${idx}`}
                          href={res.uploadedUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all duration-300 group cursor-pointer"
                        >
                          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-inner border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors mr-4">
                            <FileTextIcon />
                          </div>
                          
                          <div className="flex-1 overflow-hidden pr-2">
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 truncate transition-colors">
                              {res.title || "Attached Document"}
                            </h4>
                            {res.details && (
                              <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                                {res.details}
                              </p>
                            )}
                          </div>

                          <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                            <DownloadIcon />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

            </section>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-slate-200 rounded-3xl p-16 shadow-sm text-center max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-5 border border-amber-100">
            <FolderIcon />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">Your Vault is Empty</h3>
          <p className="text-slate-500 font-medium leading-relaxed">
            There are currently no downloadable resources attached to your enrolled courses. As instructors upload slides and code files to your videos, they will automatically appear here.
          </p>
          <Link href="/portal" className="inline-block mt-8 bg-slate-900 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl transition-colors">
            Return to Dashboard
          </Link>
        </div>
      )}

    </main>
  );
}