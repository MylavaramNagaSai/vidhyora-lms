"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

// --- Icons ---
const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5">
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);

const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const RotateCcwIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
    <polyline points="1 4 1 10 7 10"></polyline>
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
  </svg>
);

interface ActiveCourseCardProps {
  course: any;
  isFirst: boolean;
  studentEmail: string;
}

export default function ActiveCourseCard({ course, isFirst, studentEmail }: ActiveCourseCardProps) {
  const [completedLessons, setCompletedLessons] = useState(0);
  
  // Calculate total lessons safely
  const totalLessons = course.videos?.length || parseInt(course.totalVideos) || 0;

  useEffect(() => {
    const fetchProgress = async () => {
      if (!studentEmail || !course.id) return;
      
      try {
        // Look up the student's progress document for this specific course
        const progressRef = doc(db, 'course_progress', `${studentEmail}_${course.id}`);
        const progressSnap = await getDoc(progressRef);

        if (progressSnap.exists()) {
          const data = progressSnap.data();
          const completedCount = data.completedVideos?.length || 0;
          setCompletedLessons(completedCount);
        }
      } catch (error) {
        console.error("Error fetching course progress:", error);
      }
    };

    fetchProgress();
  }, [studentEmail, course.id]);

  // Calculate percentage safely
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const isCompleted = totalLessons > 0 && completedLessons >= totalLessons;

  return (
    <div className={`bg-white border rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-6 transition-all hover:shadow-md ${isFirst ? 'border-blue-200' : 'border-slate-200'}`}>
      
      {/* Course Thumbnail */}
      <div className="w-full md:w-64 h-36 md:h-auto bg-slate-100 rounded-2xl overflow-hidden shrink-0 border border-slate-200 relative group">
        {course.thumbnail || course.imageUrl ? (
          <img src={course.thumbnail || course.imageUrl} alt={course.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No Image</span>
          </div>
        )}
        
        {/* Play Overlay */}
        <Link href={`/portal/course/${course.id}`} className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg text-blue-600 pl-1">
            <PlayIcon />
          </div>
        </Link>
      </div>

      {/* Course Details & Progress */}
      <div className="flex-1 flex flex-col justify-center">
        
        {/* Clean, Non-Overlapping Badge moved inside the text column */}
        {isFirst && (
          <div className={`w-fit mb-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm flex items-center gap-1.5 ${
            isCompleted ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}>
            {isCompleted ? <span className="w-2 h-2 rounded-full bg-emerald-500"></span> : <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>}
            {isCompleted ? 'Completed' : 'In Progress'}
          </div>
        )}

        {/* Title & Meta */}
        <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight">
          {course.title || course.name}
        </h3>
        
        <div className="flex items-center gap-4 text-xs font-bold text-slate-500 mb-6">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
            {course.chapters || course.sessions || 0} Chapters
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            {course.days || course.duration || 0} Days
          </span>
        </div>

        {/* Progress Bar Area */}
        <div className="mb-5">
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest mb-2">
            <span className={isCompleted ? "text-emerald-600" : "text-blue-600"}>
              {progressPercent}% Completed
            </span>
            <span className="text-slate-400">
              {completedLessons} / {totalLessons} Lessons
            </span>
          </div>
          
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div 
              className={`h-full transition-all duration-1000 ease-out ${isCompleted ? 'bg-emerald-500' : 'bg-blue-600'}`}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* --- DYNAMIC ACTION BUTTONS --- */}
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-50">
          
          {isCompleted ? (
            // COMPLETED STATE
            <div className="flex items-center w-full sm:w-auto gap-3">
              <div className="flex-1 sm:flex-none flex items-center justify-center bg-emerald-50 text-emerald-700 px-5 py-2.5 rounded-xl text-sm font-black border border-emerald-100 shadow-sm cursor-default">
                <CheckCircleIcon /> Completed
              </div>
              <Link 
                href={`/portal/course/${course.id}`} 
                className="flex-1 sm:flex-none flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm"
              >
                <RotateCcwIcon /> Watch Again
              </Link>
            </div>
          ) : (
            // IN PROGRESS STATE
            <div className="flex items-center w-full sm:w-auto">
              <Link 
                href={`/portal/course/${course.id}`} 
                className="w-full sm:w-auto flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-xl text-sm font-black transition-all shadow-md shadow-blue-600/20"
              >
                <PlayIcon /> Resume Course
              </Link>
            </div>
          )}
          
        </div>

      </div>
    </div>
  );
}