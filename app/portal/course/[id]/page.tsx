"use client";
import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, where, getDocs, addDoc, serverTimestamp, onSnapshot, setDoc, updateDoc, arrayUnion } from 'firebase/firestore';

// --- Premium Icons ---
const PlayIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>);
const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>);
const HomeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>);
const FileTextIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>);
const DownloadIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>);
// FIXED: Added className prop support to MessageIcon
const MessageIcon = ({ className }: { className?: string }) => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>);
const SendIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const LockIconLg = () => (<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);
const LockIconSm = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);

export default function CoursePlayer({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const courseId = unwrappedParams.id;
  const router = useRouter();
  
  const [course, setCourse] = useState<any>(null);
  const [studentDetails, setStudentDetails] = useState<{email: string, name: string} | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  // --- Progress & Drip-Feed State ---
  const [completedVideos, setCompletedVideos] = useState<number[]>([]);
  const [isMarkingComplete, setIsMarkingComplete] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [unlockedDays, setUnlockedDays] = useState(0);

  // 1. Initial Authentication & Drip-Feed Calculation
  useEffect(() => {
    const authenticateAndFetchData = async () => {
      try {
        const authRes = await fetch('/api/auth/me'); 
        if (!authRes.ok) return router.push('/login');
        const { email } = await authRes.json();

        const studentQ = query(collection(db, 'lms_students'), where('email', '==', email));
        const studentSnap = await getDocs(studentQ);
        if (studentSnap.empty || studentSnap.docs[0].data().status === 'Revoked') return router.push('/portal');

        const studentData = studentSnap.docs[0].data();
        setStudentDetails({
          email: email,
          name: studentData.studentName || studentData.name || email.split('@')[0]
        });

        const courseRef = doc(db, 'mediaVaults', courseId);
        const courseSnap = await getDoc(courseRef);
        if (!courseSnap.exists() || courseSnap.data().status !== 'Published') return router.push('/portal');

        const courseData = { id: courseSnap.id, ...courseSnap.data() } as any;

        if (studentData.accessType !== 'Full Platform Bundle' && !studentData.specificCourses?.includes(courseData.name)) {
          return router.push('/portal'); 
        }

        setCourse(courseData);

        // Fetch or Initialize Progress (which holds the exact timestamp they started the course)
        const progressDocId = `${email}_${courseId}`;
        const progressRef = doc(db, 'course_progress', progressDocId);
        
        const unsubscribeProgress = onSnapshot(progressRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            setCompletedVideos(data.completedVideos || []);
            
            // Capture their exact start date (or fallback to now if migrating old data)
            const sDate = data.startedAt ? (data.startedAt.toDate ? data.startedAt.toDate() : new Date(data.startedAt)) : new Date();
            setStartDate(sDate);
          } else {
            // First time opening the course: Log their start time permanently
            setDoc(progressRef, {
              studentEmail: email,
              courseId: courseId,
              completedVideos: [],
              totalVideos: courseData.videos?.length || 0,
              lastAccessed: serverTimestamp(),
              startedAt: serverTimestamp() // <--- Crucial for drip-feed logic
            });
            setStartDate(new Date());
          }
        });

        setIsLoading(false);
        return () => unsubscribeProgress();

      } catch (error) {
        console.error("Error loading player:", error);
        router.push('/portal');
      }
    };
    authenticateAndFetchData();
  }, [courseId, router]);

  // 2. Drip-Feed Unlock Calculation (Runs whenever startDate is established)
  useEffect(() => {
    if (!startDate) return;
    
    // Calculate midnights passed between start date and today
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 86400000 ms in a day. Math.floor ensures exact calendar day differences.
    const diffDays = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    setUnlockedDays(Math.max(0, diffDays));
  }, [startDate]);

  // 3. Fetch Comments Live
  useEffect(() => {
    if (!courseId) return;
    const q = query(
      collection(db, 'course_comments'), 
      where('courseId', '==', courseId),
      where('videoIndex', '==', activeVideoIndex)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedComments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      fetchedComments.sort((a: any, b: any) => (b.timestamp?.toMillis() || 0) - (a.timestamp?.toMillis() || 0));
      setComments(fetchedComments);
    });

    return () => unsubscribe();
  }, [courseId, activeVideoIndex]);

  // --- Mark as Complete Function ---
  const handleMarkComplete = async () => {
    if (!studentDetails || !course) return;
    setIsMarkingComplete(true);

    try {
      const progressDocId = `${studentDetails.email}_${courseId}`;
      const progressRef = doc(db, 'course_progress', progressDocId);
      
      await updateDoc(progressRef, {
        completedVideos: arrayUnion(activeVideoIndex),
        lastAccessed: serverTimestamp(),
        totalVideos: course.videos.length
      });

      // Auto-advance to next video if available
      if (activeVideoIndex < course.videos.length - 1) {
        setActiveVideoIndex(activeVideoIndex + 1);
        const container = document.getElementById('main-scroll-container');
        if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
      }

    } catch (error) {
      console.error("Error marking complete:", error);
    } finally {
      setIsMarkingComplete(false);
    }
  };

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !studentDetails || !course) return;

    setIsSubmittingComment(true);
    try {
      const activeVideo = course.videos[activeVideoIndex];
      await addDoc(collection(db, 'course_comments'), {
        courseId: course.id,
        courseName: course.name,
        videoIndex: activeVideoIndex,
        videoTitle: activeVideo.title || `Video ${activeVideoIndex + 1}`,
        studentEmail: studentDetails.email,
        studentName: studentDetails.name,
        text: newComment.trim(),
        timestamp: serverTimestamp(),
        status: 'unanswered', 
        replies: [] 
      });
      setNewComment("");
    } catch (error) {
      console.error("Error posting comment:", error);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const formatTimeAgo = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  if (isLoading) {
    return <div className="h-screen bg-[#090E17] flex items-center justify-center"><div className="w-10 h-10 border-4 border-slate-800 border-t-blue-500 rounded-full animate-spin"></div></div>;
  }

  if (!course || !course.videos || course.videos.length === 0) {
    return (
      <div className="h-screen bg-[#090E17] flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-black mb-2">No videos available</h2>
        <Link href="/portal" className="bg-blue-600 px-6 py-2 rounded-xl font-bold hover:bg-blue-500 mt-4 transition-colors">Go Back</Link>
      </div>
    );
  }

  const activeVideo = course.videos[activeVideoIndex];
  const isCurrentlyCompleted = completedVideos.includes(activeVideoIndex);
  
  // --- Drip-Feed Verification Variables ---
  const isCurrentlyLocked = activeVideoIndex > unlockedDays;
  const daysToWait = activeVideoIndex - unlockedDays;

  return (
    <div className="h-[100dvh] w-full bg-[#090E17] flex flex-col overflow-hidden font-sans">
      
      {/* 1. FIXED HEADER */}
      <header className="h-16 shrink-0 bg-[#131C31] border-b border-slate-800/80 flex items-center justify-between px-4 md:px-6 z-50 shadow-md">
        <div className="flex items-center gap-3 md:gap-5">
          <Link href="/" className="flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-blue-600 transition-all shadow-sm" title="Return to Main Website">
            <HomeIcon />
          </Link>
          <div className="w-px h-5 bg-slate-700/50 hidden sm:block"></div>
          <Link href="/portal" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-bold text-sm">
            <ArrowLeftIcon /> <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <div className="w-px h-5 bg-slate-700/50 hidden md:block"></div>
          <h1 className="text-sm md:text-base font-black text-slate-200 truncate max-w-[180px] lg:max-w-md hidden sm:block">
            {course.name}
          </h1>
        </div>

        <div className="flex items-center">
          <div className="text-[10px] md:text-xs font-black text-blue-400 uppercase tracking-widest bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-500/20 shadow-inner flex items-center gap-2">
            Module {activeVideoIndex + 1} <span className="hidden sm:inline">of {course.videos.length}</span>
            <span className="text-white ml-2 pl-2 border-l border-blue-500/30">
              {Math.round((completedVideos.length / course.videos.length) * 100)}% Done
            </span>
          </div>
        </div>
      </header>

      {/* 2. FIXED MAIN WRAPPER */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* LEFT PANE: Video Player & Details */}
        <div id="main-scroll-container" className="flex-1 flex flex-col bg-[#0b1120] overflow-y-auto custom-scrollbar relative z-0">
          
          {/* Cinematic Iframe Container OR Lock Screen Overlay */}
          <div className="w-full relative pt-[56.25%] bg-black shrink-0 border-b border-slate-800/80 shadow-2xl">
            {isCurrentlyLocked ? (
              // LOCKED UI (Completely blocks iframe access)
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0b1120] to-black z-20 px-6 text-center">
                <div className="w-20 h-20 bg-blue-600/10 border border-blue-500/30 text-blue-500 rounded-3xl flex items-center justify-center mb-6 shadow-inner shadow-blue-500/10">
                  <LockIconLg />
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">Module Locked</h2>
                <p className="text-slate-400 font-medium max-w-lg text-sm md:text-base leading-relaxed">
                  To ensure maximum retention, modules are drip-fed daily. This specific module will automatically unlock at midnight <strong className="text-blue-400">{daysToWait === 1 ? 'tonight' : `in ${daysToWait} days`}</strong>.
                </p>
                <div className="mt-8">
                  <div className="h-1.5 w-32 bg-slate-800 rounded-full overflow-hidden mx-auto">
                    <div className="h-full w-1/3 bg-blue-600 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ) : (
              // UNLOCKED UI (Normal Iframe)
              <div className="absolute left-0 top-[-60px] w-full h-[calc(100%+60px)] [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-none" dangerouslySetInnerHTML={{ __html: activeVideo.iframe }} />
            )}
          </div>

          {/* Details Wrapper */}
          <div className="w-full max-w-5xl mx-auto p-6 md:p-10 shrink-0">
            
            {/* Header & Completion Button Row */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tight">
                  {activeVideo.title || `Video ${activeVideoIndex + 1}`}
                </h2>
                <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-3xl">
                  {activeVideo.description || "No description provided for this lesson."}
                </p>
              </div>
              
              {/* Only show Mark Complete logic if the module is actually unlocked */}
              {!isCurrentlyLocked && (
                <div className="shrink-0">
                  {isCurrentlyCompleted ? (
                    <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold px-6 py-3 rounded-xl shadow-inner">
                      <CheckCircleIcon /> Completed
                    </div>
                  ) : (
                    <button 
                      onClick={handleMarkComplete}
                      disabled={isMarkingComplete}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-900/20 transition-all disabled:opacity-50"
                    >
                      <CheckCircleIcon /> {isMarkingComplete ? 'Saving...' : 'Mark as Complete'}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* --- PREMIUM RESOURCES SECTION (Disabled if locked) --- */}
            {activeVideo.resources && activeVideo.resources.length > 0 && (
              <div className={`mt-8 pt-8 border-t border-slate-800/60 ${isCurrentlyLocked ? 'opacity-30 pointer-events-none' : ''}`}>
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-5">Lesson Resources ({activeVideo.resources.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeVideo.resources.map((resource: any) => (
                    <a key={resource.id} href={resource.uploadedUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-[#0f172a] border border-slate-800 hover:border-blue-500/50 hover:bg-[#121c33] transition-all duration-200 group cursor-pointer shadow-sm">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-colors"><FileTextIcon /></div>
                      <div className="flex-1 overflow-hidden">
                        <h4 className="text-sm font-bold text-slate-200 group-hover:text-blue-400 truncate transition-colors">{resource.title || "Attached Document"}</h4>
                        {resource.details && <p className="text-xs font-medium text-slate-500 truncate mt-1">{resource.details}</p>}
                      </div>
                      <div className="w-8 h-8 rounded-full text-slate-500 group-hover:text-blue-400 flex items-center justify-center shrink-0 transition-colors"><DownloadIcon /></div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* --- PREMIUM Q&A / DOUBTS SECTION --- */}
            <div className="mt-12 pt-10 border-t border-slate-800/60 pb-16">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-inner"><MessageIcon /></div>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">Course Q&A</h3>
                </div>
                <span className="text-xs font-bold text-slate-400 bg-[#0f172a] border border-slate-800 px-3 py-1.5 rounded-lg shadow-sm">{comments.length} Discussion{comments.length !== 1 ? 's' : ''}</span>
              </div>

              {/* Prevent commenting on locked videos */}
              {isCurrentlyLocked ? (
                <div className="mb-10 bg-[#0f172a] p-5 rounded-3xl border border-slate-800 flex items-center gap-3 text-slate-500 font-bold text-sm">
                  <LockIconSm /> This discussion board will open when the module unlocks.
                </div>
              ) : (
                <form onSubmit={handlePostComment} className="mb-10 bg-[#0f172a] p-4 rounded-3xl border border-slate-700/50 shadow-lg focus-within:border-blue-500/50 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all duration-300">
                  <textarea rows={3} value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Have a doubt? Ask the instructor here..." className="w-full bg-transparent text-slate-200 placeholder-slate-500 outline-none resize-none text-sm font-medium px-2 py-1 custom-scrollbar" />
                  <div className="flex justify-end mt-2 pt-3 border-t border-slate-800/80">
                    <button type="submit" disabled={isSubmittingComment || !newComment.trim()} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all shadow-md shadow-blue-900/20">
                      {isSubmittingComment ? 'Posting...' : <><SendIcon /> Ask Question</>}
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-8">
                {comments.length > 0 ? comments.map(comment => (
                  <div key={comment.id} className="flex gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-black text-base md:text-lg shrink-0 shadow-lg shadow-indigo-900/20">{comment.studentName?.charAt(0).toUpperCase() || 'S'}</div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="flex items-center mb-1.5 ml-1">
                          <span className="font-black text-slate-200 text-sm tracking-wide mr-3">{comment.studentName}</span>
                          <span className="text-[10px] font-bold text-slate-400 bg-[#0f172a] border border-slate-800 px-2 py-0.5 rounded-md shadow-sm">{formatTimeAgo(comment.timestamp)}</span>
                        </div>
                        <div className="bg-[#0f172a] p-5 rounded-2xl rounded-tl-none border border-slate-800 shadow-sm"><p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-medium">{comment.text}</p></div>
                      </div>
                      {comment.replies && comment.replies.length > 0 && (
                        <div className="space-y-4 pl-4 md:pl-6 border-l-2 border-slate-800/50 mt-4 relative">
                          {comment.replies.map((reply: any, rIdx: number) => (
                            <div key={rIdx} className="flex gap-3 relative">
                              <div className="absolute top-5 -left-4 md:-left-6 w-4 md:w-6 border-t-2 border-slate-800/50"></div>
                              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center font-black text-xs md:text-sm shrink-0 shadow-md shadow-blue-900/30 relative z-10">V</div>
                              <div className="flex-1">
                                <div className="flex items-center mb-1.5 ml-1">
                                  <span className="font-black text-blue-400 text-xs uppercase tracking-wider mr-3">Instructor Reply</span>
                                  <span className="text-[10px] font-bold text-blue-400/70 bg-blue-900/20 border border-blue-800/40 px-2 py-0.5 rounded-md">{formatTimeAgo(reply.timestamp)}</span>
                                </div>
                                <div className="bg-blue-900/10 p-4 rounded-2xl rounded-tl-none border border-blue-800/30 shadow-sm"><p className="text-blue-100 text-sm leading-relaxed whitespace-pre-wrap font-medium">{reply.text}</p></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-16 bg-[#0f172a] rounded-3xl border border-slate-800 border-dashed"><MessageIcon className="mx-auto text-slate-600 mb-3" /><p className="text-slate-400 text-sm font-bold">No questions asked yet.</p></div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT PANE: FIXED PLAYLIST SIDEBAR */}
        <div className="w-full lg:w-[400px] xl:w-[420px] bg-[#131C31] border-l border-slate-800/80 flex flex-col shrink-0 h-full z-10 shadow-2xl">
          <div className="p-6 border-b border-slate-800/80 shrink-0 bg-[#131C31]">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Course Playlist</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
            {course.videos.map((video: any, idx: number) => {
              const isActive = idx === activeVideoIndex;
              const isDone = completedVideos.includes(idx);
              const isLocked = idx > unlockedDays; // Determines if the module requires waiting

              return (
                <button 
                  key={idx} 
                  onClick={() => setActiveVideoIndex(idx)} 
                  className={`w-full text-left p-4 rounded-2xl flex gap-4 transition-all duration-300 ${
                    isActive ? 'bg-blue-600/10 border border-blue-500/30 shadow-inner' : 
                    isLocked ? 'opacity-60 hover:opacity-100 hover:bg-slate-800/30 border border-transparent' :
                    'bg-transparent border border-transparent hover:bg-slate-800/50 hover:border-slate-700/50'
                  }`}
                >
                  {/* Dynamic Icon based on state */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 
                    isLocked ? 'bg-slate-800/40 text-slate-500 border border-slate-700/50' :
                    isDone ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 
                    'bg-slate-800/80 text-slate-400'
                  }`}>
                    {isActive ? <PlayIcon /> : isLocked ? <LockIconSm /> : isDone ? <CheckCircleIcon /> : <span className="font-bold text-sm">{idx + 1}</span>}
                  </div>
                  
                  <div className="flex-1 overflow-hidden flex flex-col justify-center">
                    <h4 className={`text-sm font-bold truncate leading-tight ${isActive ? 'text-white' : isDone ? 'text-slate-300' : 'text-slate-400'}`}>
                      {video.title || `Untitled Video ${idx + 1}`}
                    </h4>
                    
                    {/* Status Text under video title */}
                    <span className={`text-[10px] font-black uppercase tracking-widest mt-1 block ${
                      isActive ? 'text-blue-400' : 
                      isLocked ? 'text-slate-500' :
                      isDone ? 'text-emerald-500' : 'hidden'
                    }`}>
                      {isActive ? 'Now Playing' : isLocked ? 'Unlocks Later' : 'Completed ✓'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}