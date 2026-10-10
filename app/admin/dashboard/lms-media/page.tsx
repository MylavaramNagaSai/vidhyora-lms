"use client";
import React, { useState, useEffect } from 'react';
import { db, storage } from '@/lib/firebase';
import { collection, doc, setDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// --- Premium SVG Icons ---
const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 mb-3">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const SaveIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17 21 17 13 7 13 7 21"></polyline>
    <polyline points="7 3 7 8 15 8"></polyline>
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const DangerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-600">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
  </svg>
);

export default function LMSMediaManager() {
  const [view, setView] = useState<'directory' | 'dashboard'>('directory');
  const [courses, setCourses] = useState<any[]>([]);
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  
  const [isFetchingData, setIsFetchingData] = useState(true);
  const [isSavingVideos, setIsSavingVideos] = useState(false);
  
  const [slotToDelete, setSlotToDelete] = useState<number | null>(null);
  const [videoForms, setVideoForms] = useState<any[]>([]);
  const [previewVideo, setPreviewVideo] = useState<any | null>(null);

  // --- NEW: DUAL REAL-TIME LISTENER ---
  useEffect(() => {
    // 1. Listen to Courses Database
    const unsubscribeCourses = onSnapshot(collection(db, 'courses'), (coursesSnap) => {
      
      // 2. Listen to Vaults Database
      const unsubscribeVaults = onSnapshot(collection(db, 'mediaVaults'), (vaultsSnap) => {
        const vaults = vaultsSnap.docs.map(doc => ({ vaultId: doc.id, ...(doc.data() as any) }));
        
        // Merge the two real-time streams
        const integratedCourses = coursesSnap.docs.map(doc => {
          const courseData = doc.data() as any;
          const vaultData = vaults.find(v => v.vaultId === doc.id) || null;
          return { id: doc.id, ...courseData, vaultData };
        });

        setCourses(integratedCourses);
        setIsFetchingData(false);
      });

      return () => unsubscribeVaults();
    });

    return () => unsubscribeCourses();
  }, []);

  // Open the Course Builder and generate the boxes
  const openCourseDashboard = (course: any) => {
    setActiveCourseId(course.id);
    
    // Load existing videos from the vault, or provide an empty starting slot
    const existingVideos = course.vaultData?.videos || [];
    
    const initializedForms = existingVideos.length > 0 
      ? existingVideos.map((v: any) => ({ ...v, resources: v.resources || [] }))
      : [{ title: '', description: '', iframe: '', resources: [] }];

    setVideoForms(initializedForms);
    setView('dashboard');
  };

  const handleAddVideoSlot = () => {
    setVideoForms([...videoForms, { title: '', description: '', iframe: '', resources: [] }]);
  };

  const handleVideoChange = (index: number, field: string, value: string) => {
    const updatedForms = [...videoForms];
    updatedForms[index] = { ...updatedForms[index], [field]: value };
    setVideoForms(updatedForms);
  };

  const handleAddResource = (videoIdx: number) => {
    const updatedForms = [...videoForms];
    if (!updatedForms[videoIdx].resources) updatedForms[videoIdx].resources = [];
    updatedForms[videoIdx].resources.push({ id: Date.now().toString(), title: '', details: '', file: null, uploadedUrl: '' });
    setVideoForms(updatedForms);
  };

  const handleRemoveResource = (videoIdx: number, resourceId: string) => {
    const updatedForms = [...videoForms];
    updatedForms[videoIdx].resources = updatedForms[videoIdx].resources.filter((r: any) => r.id !== resourceId);
    setVideoForms(updatedForms);
  };

  const handleResourceChange = (videoIdx: number, resourceId: string, field: string, value: any) => {
    const updatedForms = [...videoForms];
    updatedForms[videoIdx].resources = updatedForms[videoIdx].resources.map((r: any) => 
      r.id === resourceId ? { ...r, [field]: value } : r
    );
    setVideoForms(updatedForms);
  };

  const confirmDeleteVideoSlot = () => {
    if (slotToDelete === null) return;
    const updatedForms = [...videoForms];
    updatedForms.splice(slotToDelete, 1);
    setVideoForms(updatedForms);
    setSlotToDelete(null);
  };

  // AUTOMATED SAVE: Connects video data strictly to the specific Course ID
  const handleSaveAllVideos = async () => {
    if (!activeCourseId) return;
    setIsSavingVideos(true);

    try {
      const activeCourse = courses.find(c => c.id === activeCourseId);
      const courseTitle = activeCourse?.title || activeCourse?.name || 'Untitled Course';

      // 1. Upload files
      const processedVideos = await Promise.all(videoForms.map(async (video) => {
        const resources = video.resources || [];
        const processedResources = await Promise.all(resources.map(async (res: any) => {
          if (res.file) {
            const fileRef = ref(storage, `course_resources/${activeCourseId}/${Date.now()}_${res.file.name}`);
            await uploadBytes(fileRef, res.file);
            const downloadUrl = await getDownloadURL(fileRef);
            return { ...res, uploadedUrl: downloadUrl, file: null }; 
          }
          return res;
        }));
        return { ...video, resources: processedResources };
      }));

      // 2. Save everything to mediaVaults using the exact same ID as the course
      // We use setDoc with { merge: true } so it creates the document if it's the first time
      const vaultRef = doc(db, 'mediaVaults', activeCourseId);
      const newVideoCount = processedVideos.length.toString();

      await setDoc(vaultRef, {
        name: courseTitle, 
        videos: processedVideos,
        totalVideos: newVideoCount,
        status: 'Published', // Auto publish internal media status
        updatedAt: serverTimestamp()
      }, { merge: true });
      
      // Note: With real-time listeners, we don't strictly need to update local state manually,
      // but keeping it ensures instantaneous UI feedback without waiting for the network round-trip.
      setCourses(courses.map(c => c.id === activeCourseId ? { 
        ...c, 
        vaultData: { ...(c.vaultData || {}), videos: processedVideos, totalVideos: newVideoCount, status: 'Published' } 
      } : c));
      
      setVideoForms(processedVideos); 
      alert("All videos and files saved securely to this course!");
    } catch (error) {
      console.error("Error saving videos:", error);
      alert("Failed to save changes.");
    } finally {
      setIsSavingVideos(false);
    }
  };

  const activeCourse = courses.find(c => c.id === activeCourseId);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-12">
       
       {/* HEADER */}
       <div className="flex items-center justify-between">
         <div>
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">
             {view === 'directory' ? 'LMS Media Vault' : 'Course Video Builder'}
           </h2>
           <p className="text-slate-500 font-medium mt-1">
             {view === 'directory' 
               ? 'Manage video content and resources for your deployed courses.' 
               : `Managing content for: ${activeCourse?.title || activeCourse?.name}`}
           </p>
         </div>
         {view === 'dashboard' && (
           <button onClick={() => setView('directory')} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:text-blue-600 font-bold text-sm rounded-xl transition-all shadow-sm">
             <ArrowLeftIcon /> Back to Catalog
           </button>
         )}
       </div>

       {/* ======================= DIRECTORY VIEW (GRID) ======================= */}
       {view === 'directory' && (
         <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">
           
           {isFetchingData ? (
             <div className="text-center py-16 text-slate-400 font-bold text-sm">
               <div className="w-6 h-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-3"></div>
               Syncing with Course Manager...
             </div>
           ) : (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {courses.map((course) => {
                 const displayImage = course.imageUrl || course.thumbnail || course.coverImage;
                 const videoCount = course.vaultData?.videos?.length || 0;
                 const isConfigured = videoCount > 0;

                 return (
                   <div 
                     key={course.id} 
                     onClick={() => openCourseDashboard(course)} 
                     className="p-6 border border-slate-200 rounded-2xl hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group bg-slate-50 hover:bg-white relative overflow-hidden flex flex-col h-full"
                   >
                     <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full blur-2xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                     {displayImage ? (
                       <img src={displayImage} alt={course.title} className="w-16 h-12 object-cover rounded-lg mb-4 shadow-sm border border-slate-200" />
                     ) : (
                       <FolderIcon />
                     )}
                     
                     <h4 className="font-bold text-slate-900 text-lg mb-2 leading-tight group-hover:text-blue-600 transition-colors relative z-10">
                       {course.title || course.name}
                     </h4>
                     
                     <div className="flex items-center gap-2 mb-6 relative z-10">
                       <span className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-md ${isConfigured ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                         {isConfigured ? 'Active Media' : 'Empty Vault'}
                       </span>
                       <span className="text-xs font-bold text-slate-400">{videoCount} Videos Attached</span>
                     </div>

                     <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 relative z-10 mt-auto">
                       <div>
                         <div className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Level</div>
                         <div className="text-sm font-bold text-slate-700 truncate">{course.level || course.difficulty || 'All Levels'}</div>
                       </div>
                       <div>
                         <div className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Category</div>
                         <div className="text-sm font-bold text-slate-700 truncate">{course.category || 'General'}</div>
                       </div>
                     </div>
                   </div>
                 );
               })}

               {courses.length === 0 && (
                 <div className="col-span-full text-center py-16 text-slate-500 font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                   No courses found. Add a course in the Course Manager first.
                 </div>
               )}
             </div>
           )}
         </div>
       )}

       {/* ======================= DASHBOARD BUILDER VIEW ======================= */}
       {view === 'dashboard' && activeCourse && (
         <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
           
           {/* Builder Action Header */}
           <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between sticky top-4 z-40 gap-4">
             <div className="flex items-center gap-3">
               <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-black tracking-wide shrink-0">
                 {videoForms.length} Video Slots
               </span>
               <span className="text-sm font-medium text-slate-500 hidden lg:block">Fill in the data, attach resources, and paste your Drive IFrames.</span>
             </div>
             
             <div className="flex gap-3">
               <button 
                 onClick={handleAddVideoSlot}
                 className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-bold py-2.5 px-5 rounded-xl transition-all shadow-sm shrink-0"
               >
                 <PlusIcon /> Add Slot
               </button>

               <button 
                 onClick={handleSaveAllVideos}
                 disabled={isSavingVideos}
                 className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-md shadow-blue-600/20 disabled:opacity-50 shrink-0"
               >
                 <SaveIcon /> {isSavingVideos ? 'Saving/Uploading...' : 'Save All Changes'}
               </button>
             </div>
           </div>

           {/* Generated Video Form Boxes */}
           <div className="space-y-6">
             {videoForms.map((video, idx) => (
               <div key={idx} className="bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col relative overflow-hidden group hover:border-blue-300 transition-colors">
                 
                 <div className="absolute top-0 left-0 bg-slate-900 text-white text-xs font-black px-4 py-1.5 rounded-br-xl shadow-sm">
                   Video #{idx + 1}
                 </div>

                 <button 
                   onClick={() => setSlotToDelete(idx)}
                   className="absolute top-0 right-0 bg-slate-100 text-slate-400 hover:text-white hover:bg-red-500 p-2.5 rounded-bl-xl shadow-sm transition-colors z-10"
                   title="Delete Video Slot"
                 >
                   <TrashIcon />
                 </button>

                 {/* TOP SECTION: Form Fields & IFrame */}
                 <div className="p-6 pt-10 flex flex-col lg:flex-row gap-6">
                   <div className="flex-1 space-y-4">
                     <div>
                       <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">Video Title</label>
                       <input 
                         type="text" 
                         value={video.title} 
                         onChange={(e) => handleVideoChange(idx, 'title', e.target.value)}
                         placeholder={`Enter title for video ${idx + 1}...`}
                         className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-900 text-sm" 
                       />
                     </div>
                     <div>
                       <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">Description</label>
                       <textarea 
                         rows={2}
                         value={video.description} 
                         onChange={(e) => handleVideoChange(idx, 'description', e.target.value)}
                         placeholder="What will students learn in this video?"
                         className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm resize-none" 
                       />
                     </div>
                   </div>

                   {/* Iframe Field & Actions */}
                   <div className="flex-1 flex flex-col">
                     <div className="flex-1">
                       <label className="block text-[10px] font-black text-blue-600 uppercase tracking-wider mb-2">Google Drive IFrame Embed Code</label>
                       <textarea 
                         rows={4}
                         value={video.iframe} 
                         onChange={(e) => handleVideoChange(idx, 'iframe', e.target.value)}
                         placeholder='<iframe src="https://drive.google.com/file/d/VIDEO_ID/preview" width="640" height="480" allow="autoplay"></iframe>'
                         className="w-full h-24 px-4 py-2.5 rounded-xl border border-blue-200 focus:border-blue-500 outline-none font-mono text-slate-700 text-xs bg-blue-50/30 resize-none" 
                       />
                     </div>
                     
                     <div className="mt-4 flex justify-end">
                       <button 
                         onClick={() => setPreviewVideo(video)}
                         disabled={!video.iframe}
                         className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-5 rounded-lg text-sm transition-colors disabled:opacity-50"
                       >
                         <EyeIcon /> Preview Embed
                       </button>
                     </div>
                   </div>
                 </div>

                 {/* BOTTOM SECTION: File Uploads */}
                 <div className="bg-slate-50 p-6 border-t border-slate-100">
                   <div className="flex items-center justify-between mb-4">
                     <div>
                       <h4 className="text-sm font-black text-slate-700">Attached Resources</h4>
                       <p className="text-xs font-medium text-slate-500 mt-1">Upload PDFs, PPTs, or Cheat Sheets for this specific lesson.</p>
                     </div>
                     <button 
                       onClick={() => handleAddResource(idx)} 
                       className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold rounded-xl transition-colors shadow-sm"
                     >
                       <FileIcon /> Add Attachment
                     </button>
                   </div>

                   <div className="space-y-3">
                     {(video.resources || []).map((resource: any) => (
                       <div key={resource.id} className="flex flex-col md:flex-row gap-4 items-start md:items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative pr-12">
                         
                         <div className="flex-1 w-full space-y-3">
                           <input 
                             type="text" 
                             value={resource.title} 
                             onChange={(e) => handleResourceChange(idx, resource.id, 'title', e.target.value)}
                             placeholder="Resource Title (e.g. Chapter 1 Slides)"
                             className="w-full border-b border-slate-200 px-2 py-1.5 outline-none focus:border-blue-500 font-bold text-sm text-slate-800"
                           />
                           <input 
                             type="text" 
                             value={resource.details} 
                             onChange={(e) => handleResourceChange(idx, resource.id, 'details', e.target.value)}
                             placeholder="Add some details or notes about this file..."
                             className="w-full px-2 outline-none font-medium text-xs text-slate-500"
                           />
                         </div>

                         <div className="shrink-0 w-full md:w-auto">
                           <input 
                             type="file" 
                             id={`file-${idx}-${resource.id}`}
                             onChange={(e) => handleResourceChange(idx, resource.id, 'file', e.target.files?.[0] || null)}
                             className="hidden" 
                             accept=".pdf,.ppt,.pptx,.doc,.docx,.zip"
                           />
                           <label 
                             htmlFor={`file-${idx}-${resource.id}`}
                             className={`cursor-pointer inline-flex items-center justify-center w-full md:w-auto px-4 py-2 rounded-lg text-xs font-bold border transition-colors ${
                               resource.file || resource.uploadedUrl 
                                 ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                                 : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
                             }`}
                           >
                             {resource.file ? resource.file.name : (resource.uploadedUrl ? 'File Uploaded ✓' : 'Select File')}
                           </label>
                         </div>

                         <button 
                           onClick={() => handleRemoveResource(idx, resource.id)} 
                           className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-50 border border-slate-200 rounded-full p-2 text-slate-400 hover:text-red-500 hover:border-red-200 shadow-sm transition-colors"
                           title="Remove Attachment"
                         >
                           <TrashIcon />
                         </button>
                         
                       </div>
                     ))}
                     
                     {(!video.resources || video.resources.length === 0) && (
                       <div className="text-center py-6 border-2 border-dashed border-slate-200 rounded-xl bg-white">
                         <p className="text-sm font-bold text-slate-400">No resources attached to this video yet.</p>
                       </div>
                     )}
                   </div>
                 </div>
                 
               </div>
             ))}
           </div>

         </div>
       )}

       {/* ======================= FULLSCREEN CINEMATIC PREVIEW MODAL ======================= */}
       {previewVideo && (
         <div className="fixed inset-0 z-[100] flex flex-col bg-slate-950 animate-in fade-in duration-200">
           
           <div className="flex items-center justify-between p-6 border-b border-slate-800 shrink-0 bg-slate-950 z-10 shadow-md">
             <div>
               <h3 className="text-xl font-black text-white tracking-tight">{previewVideo.title || "Untitled Video"}</h3>
               <p className="text-sm font-medium text-slate-400 mt-1">{previewVideo.description || "No description provided."}</p>
             </div>
             <button 
               onClick={() => setPreviewVideo(null)}
               className="w-10 h-10 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-colors font-bold shrink-0"
             >
               ✕
             </button>
           </div>
           
           <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
              <div 
                className="absolute top-[-60px] left-0 w-full h-[calc(100%+60px)] [&>iframe]:!w-full [&>iframe]:!h-full [&>iframe]:!border-none"
                dangerouslySetInnerHTML={{ __html: previewVideo.iframe }}
              />
           </div>

         </div>
       )}

       {/* ======================= CUSTOM SLOT DELETE MODAL ======================= */}
       {slotToDelete !== null && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
           <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-200">
             <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-5">
               <DangerIcon />
             </div>
             <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">Remove Video Slot?</h3>
             <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">
               Are you sure you want to remove this video slot? You still need to click <span className="font-bold text-slate-700">'Save All Changes'</span> at the top to finalize this deletion.
             </p>
             <div className="flex items-center gap-3">
               <button 
                 onClick={() => setSlotToDelete(null)} 
                 className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm rounded-xl transition-colors"
               >
                 Cancel
               </button>
               <button 
                 onClick={confirmDeleteVideoSlot} 
                 className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-xl transition-colors shadow-lg shadow-red-600/20"
               >
                 Remove Slot
               </button>
             </div>
           </div>
         </div>
       )}

    </div>
  );
}