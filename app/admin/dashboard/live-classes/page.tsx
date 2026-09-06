"use client";
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, deleteDoc, addDoc, updateDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';

// --- Premium SVG Icons ---
const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const LinkIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>);
const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>);
const PhoneIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>);
const MailIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const CircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300 shrink-0"><circle cx="12" cy="12" r="10"></circle></svg>);
const EditIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>);
const TrashIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>);
const DangerIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-600"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>);

const defaultForm = {
  courseId: '',
  courseName: '',
  title: '',
  instructor: '',
  date: '',
  time: '',
  description: '',
  meetingLink: '',
};

export default function LiveClassesManagerPage() {
  const [classes, setClasses] = useState<any[]>([]);
  const [availableCourses, setAvailableCourses] = useState<any[]>([]);
  const [expandedRosterId, setExpandedRosterId] = useState<string | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Real-time tracker for dynamic statuses
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    // Tick every minute to accurately switch to Live or Completed
    const timer = setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Fetch Courses, Students, and Classes
  const fetchData = async () => {
    try {
      // 1. Fetch ALL Students to calculate exact course enrollments
      const studentsSnap = await getDocs(collection(db, 'lms_students'));
      const activeStudents = studentsSnap.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter((s: any) => s.status !== 'Revoked');

      // 2. Fetch Active Courses
      const coursesSnap = await getDocs(collection(db, 'courses'));
      const fetchedCourses = coursesSnap.docs.map(doc => {
        const data = doc.data();
        const courseName = data.title || data.name || '';
        
        // Find exactly who is enrolled in this specific course
        const enrolledStudents = activeStudents.filter((s: any) => 
          s.accessType === 'Full Platform Bundle' || 
          (s.specificCourses && s.specificCourses.includes(courseName))
        );

        return {
          id: doc.id,
          name: courseName,
          enrolledCount: enrolledStudents.length,
          studentsList: enrolledStudents
        };
      }).filter(c => c.name !== '');

      setAvailableCourses(fetchedCourses);

      // 3. Fetch Scheduled Live Classes
      const classesQuery = query(collection(db, 'course_live_classes'), orderBy('createdAt', 'desc'));
      const classesSnap = await getDocs(classesQuery);
      setClasses(classesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCourseSelection = (courseId: string, courseName: string) => {
    setFormData({ ...formData, courseId, courseName });
  };

  const triggerEdit = (liveClass: any) => {
    setEditingId(liveClass.id);
    setFormData({
      courseId: liveClass.courseId || '',
      courseName: liveClass.courseName || '',
      title: liveClass.title || '',
      instructor: liveClass.instructor || '',
      date: liveClass.date || '',
      time: liveClass.time || '',
      description: liveClass.description || '',
      meetingLink: liveClass.meetingLink || '', 
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData(defaultForm);
  };

  // --- Deletion Logic ---
  const confirmDeleteClass = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    
    try {
      await deleteDoc(doc(db, 'course_live_classes', deleteConfirmId));
      if (editingId === deleteConfirmId) cancelEdit();
      await fetchData(); 
    } catch (error) {
      console.error("Failed to delete live class:", error);
    } finally {
      setIsDeleting(false);
      setDeleteConfirmId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.courseId) return alert("Please select a target course for this class.");

    setIsSubmitting(true);
    
    try {
      const payload = { 
        ...formData, 
        status: 'Upcoming', 
        updatedAt: serverTimestamp()
      };

      if (editingId) {
        await updateDoc(doc(db, 'course_live_classes', editingId), payload);
      } else {
        await addDoc(collection(db, 'course_live_classes'), {
          ...payload,
          createdAt: serverTimestamp()
        });
      }
      
      await fetchData(); 
      cancelEdit(); 

    } catch (error) {
      console.error(error);
      alert("Failed to publish schedule.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Dynamic Status Engine ---
  const evaluateStatus = (sessionDate: string, sessionTime: string) => {
    if (!sessionDate || !sessionTime) return 'Upcoming';
    const sessionDateTime = new Date(`${sessionDate}T${sessionTime}`).getTime();
    const sessionEndTime = sessionDateTime + 7200000; // 2 hours

    if (currentTime > sessionEndTime) return 'Completed';
    if (currentTime >= sessionDateTime && currentTime <= sessionEndTime) return 'Live Now';
    return 'Upcoming';
  };

  const selectedCourseDetails = availableCourses.find(c => c.id === formData.courseId);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-12 relative">
       <div className="flex items-center justify-between">
         <div>
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">Course Live Classes</h2>
           <p className="text-slate-500 font-medium mt-1">Schedule targeted live sessions. Links will only be visible to enrolled students.</p>
         </div>
       </div>

       <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
         
         {/* LEFT COLUMN: Scheduler Form */}
         <div className="xl:col-span-5 bg-white border border-slate-200 rounded-3xl shadow-sm p-8 h-fit">
           <div className="flex items-center justify-between mb-6">
             <h3 className="text-xl font-bold text-slate-900">
               {editingId ? 'Edit Live Class' : 'Schedule New Class'}
             </h3>
             {editingId && (
               <button onClick={cancelEdit} type="button" className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">
                 Cancel Edit
               </button>
             )}
           </div>
           
           <form onSubmit={handleSubmit} className="space-y-6">
             
             {/* --- NEW VISUAL COURSE SELECTOR & ROSTER PREVIEW --- */}
             <div className="space-y-3">
               <label className="block text-xs font-black text-slate-500 uppercase tracking-wider">Select Target Course</label>
               
               <div className="max-h-60 overflow-y-auto custom-scrollbar space-y-2 pr-2">
                 {availableCourses.length === 0 && <p className="text-sm font-bold text-slate-400 p-4 border border-dashed rounded-xl border-slate-300">No courses available.</p>}
                 {availableCourses.map(course => {
                   const isSelected = formData.courseId === course.id;
                   return (
                     <div 
                       key={course.id}
                       onClick={() => handleCourseSelection(course.id, course.name)}
                       className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border ${
                         isSelected ? 'bg-blue-50/50 border-blue-300 shadow-sm' : 'bg-white border-slate-200 hover:border-blue-200 hover:bg-slate-50'
                       }`}
                     >
                       {isSelected ? <CheckCircleIcon /> : <CircleIcon />}
                       <div className="flex-1 overflow-hidden">
                         <h4 className={`text-sm font-bold truncate ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}>{course.name}</h4>
                         <p className={`text-[10px] font-black uppercase tracking-widest mt-0.5 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                           {course.enrolledCount} Registered Student{course.enrolledCount !== 1 && 's'}
                         </p>
                       </div>
                     </div>
                   );
                 })}
               </div>

               {/* ROSTER PREVIEW FOR SELECTED COURSE */}
               {selectedCourseDetails && (
                 <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                   <h4 className="text-xs font-black text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                     <UsersIcon /> Link Audience Preview
                   </h4>
                   
                   {selectedCourseDetails.studentsList.length > 0 ? (
                     <div className="max-h-40 overflow-y-auto custom-scrollbar space-y-2 pr-2">
                       {selectedCourseDetails.studentsList.map((student: any) => (
                         <div key={student.id} className="bg-white border border-slate-200 rounded-lg p-2.5 shadow-sm">
                           <p className="text-xs font-bold text-slate-900">{student.studentName || 'Unnamed'}</p>
                           <div className="flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-1 mt-1 text-[10px] font-medium text-slate-500">
                             <span className="flex items-center gap-1"><MailIcon /> {student.email}</span>
                             <span className="flex items-center gap-1"><PhoneIcon /> {student.mobile}</span>
                           </div>
                         </div>
                       ))}
                     </div>
                   ) : (
                     <p className="text-xs font-bold text-slate-400 italic">No students are currently enrolled in this track.</p>
                   )}
                 </div>
               )}
             </div>
             
             {/* Standard Class Form */}
             <div className="space-y-4 pt-4 border-t border-slate-100">
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Session Title</label>
                 <input type="text" required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" placeholder="e.g. Week 1 Q&A: Vectors" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Instructor Name</label>
                 <input type="text" required value={formData.instructor || ''} onChange={e => setFormData({...formData, instructor: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" placeholder="e.g. John Doe" />
               </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Date</label>
                 <input type="date" required value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Time (IST)</label>
                 <input type="time" required value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" />
               </div>
             </div>

             <div>
               <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Session Meeting Link (Zoom/Meet)</label>
               <input type="url" required value={formData.meetingLink || ''} onChange={e => setFormData({...formData, meetingLink: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-blue-600 text-sm" placeholder="https://zoom.us/j/..." />
             </div>

             <div>
               <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Agenda / Description</label>
               <textarea required rows={3} value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm resize-none" placeholder="What will this session cover?"></textarea>
             </div>

             <button type="submit" disabled={isSubmitting || !formData.courseId} className={`w-full py-4 text-white font-black rounded-xl transition-all disabled:opacity-50 mt-4 shadow-lg ${editingId ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'}`}>
               {isSubmitting ? 'Processing...' : editingId ? 'Update Live Class' : 'Schedule Live Class'}
             </button>
           </form>
         </div>

         {/* RIGHT COLUMN: Active Schedule & Rosters */}
         <div className="xl:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-sm p-8">
           <h3 className="text-xl font-bold text-slate-900 mb-6">Upcoming Class Roster</h3>
           
           <div className="space-y-4">
             {classes.map((liveClass) => {
               const dynamicStatus = evaluateStatus(liveClass.date, liveClass.time);
               const targetCourse = availableCourses.find(c => c.id === liveClass.courseId);
               const studentCount = targetCourse ? targetCourse.enrolledCount : 0;
               const isExpanded = expandedRosterId === liveClass.id;
               
               return (
                 <div key={liveClass.id} className="flex flex-col p-5 border border-slate-200 bg-white rounded-2xl hover:border-blue-300 transition-all shadow-sm">
                   
                   <div className="flex items-start justify-between mb-4">
                     <div>
                       <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-md mb-2 inline-block ${
                         dynamicStatus === 'Live Now' ? 'bg-red-100 text-red-600 animate-pulse' : 
                         dynamicStatus === 'Completed' ? 'bg-slate-100 text-slate-600' : 
                         'bg-blue-100 text-blue-700'
                       }`}>
                         {dynamicStatus}
                       </span>
                       <h4 className="font-bold text-slate-900 text-lg leading-tight">{liveClass.title}</h4>
                       <p className="text-xs font-bold text-slate-500 mt-1">Instructor: {liveClass.instructor}</p>
                     </div>
                     
                     <div className="flex items-center gap-1">
                       <button onClick={() => triggerEdit(liveClass)} className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors" title="Edit Class">
                         <EditIcon />
                       </button>
                       <button onClick={() => setDeleteConfirmId(liveClass.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete Class">
                         <TrashIcon />
                       </button>
                     </div>
                   </div>
                   
                   {/* Audience Box */}
                   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 p-4 bg-blue-50/50 border border-blue-100 rounded-xl">
                     <div className="flex flex-col">
                       <p className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-0.5">Target Audience</p>
                       <p className="text-sm font-bold text-blue-900">{liveClass.courseName}</p>
                     </div>
                     
                     <button 
                       onClick={() => setExpandedRosterId(isExpanded ? null : liveClass.id)}
                       className="flex items-center gap-2 px-3 py-1.5 bg-white border border-blue-200 hover:border-blue-300 rounded-lg text-xs font-bold text-blue-700 transition-colors shadow-sm w-fit"
                     >
                       <UsersIcon />
                       {isExpanded ? 'Hide Roster' : `View ${studentCount} Students`}
                     </button>
                   </div>

                   {/* Expandable Roster View */}
                   {isExpanded && targetCourse && (
                     <div className="mb-4 p-4 bg-slate-50 border border-slate-200 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                       {targetCourse.studentsList.length > 0 ? (
                         <div className="max-h-48 overflow-y-auto custom-scrollbar space-y-2 pr-2">
                           {targetCourse.studentsList.map((student: any) => (
                             <div key={student.id} className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                               <p className="text-xs font-bold text-slate-900">{student.studentName || 'Unnamed'}</p>
                               <div className="flex items-center gap-3 text-[10px] font-medium text-slate-500">
                                 <span className="flex items-center gap-1"><MailIcon /> {student.email}</span>
                                 <span className="flex items-center gap-1"><PhoneIcon /> {student.mobile}</span>
                               </div>
                             </div>
                           ))}
                         </div>
                       ) : (
                         <p className="text-xs font-bold text-slate-400 italic">No enrolled students.</p>
                       )}
                     </div>
                   )}
                   
                   <div className="flex items-center gap-1.5 mb-3">
                     <LinkIcon /> 
                     <a href={liveClass.meetingLink} target="_blank" rel="noreferrer" className="text-[11px] font-bold text-blue-600 hover:underline truncate max-w-[300px]">
                       {liveClass.meetingLink || 'No link provided'}
                     </a>
                   </div>

                   <p className="text-sm font-medium text-slate-600 line-clamp-2 mb-4">{liveClass.description}</p>
                   
                   <div className="mt-auto flex items-center gap-4 text-xs font-bold text-slate-700 bg-slate-50 p-2.5 rounded-lg w-fit border border-slate-100">
                     <span className="flex items-center gap-1.5"><CalendarIcon /> {liveClass.date}</span>
                     <span className="flex items-center gap-1.5"><ClockIcon /> {liveClass.time} IST</span>
                   </div>
                 </div>
               );
             })}

             {classes.length === 0 && (
               <div className="text-center py-12 text-slate-500 font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                 No live classes scheduled. Select a course and schedule your first session!
               </div>
             )}
           </div>
         </div>

       </div>

       {/* --- PREMIUM CUSTOM DELETE MODAL --- */}
       {deleteConfirmId && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
           <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-200">
             <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-5">
               <DangerIcon />
             </div>
             <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">Cancel Live Class?</h3>
             <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">
               This will permanently remove the live session schedule and link from the dashboard of all registered students.
             </p>
             <div className="flex items-center gap-3">
               <button 
                 onClick={() => setDeleteConfirmId(null)} 
                 disabled={isDeleting}
                 className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm rounded-xl transition-colors disabled:opacity-50"
               >
                 Go Back
               </button>
               <button 
                 onClick={confirmDeleteClass} 
                 disabled={isDeleting}
                 className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-xl transition-colors shadow-lg shadow-red-600/20 disabled:opacity-50"
               >
                 {isDeleting ? 'Deleting...' : 'Yes, Delete'}
               </button>
             </div>
           </div>
         </div>
       )}
    </div>
  );
}