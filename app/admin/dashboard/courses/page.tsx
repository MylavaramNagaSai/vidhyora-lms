"use client";
import { useState, useEffect } from 'react';
import { db, storage } from '@/lib/firebase';
import { collection, doc, setDoc, deleteDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// --- Premium SVG Icons ---
const ZapIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600 mb-[1px]"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const EditIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>);
const TrashIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>);
const DangerIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-600"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>);
const CloseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);

const defaultForm = {
  category: 'Generative AI',
  imageUrl: '',
  title: '',
  subtitle: '',
  instructorName: 'Vidhyora Experts',
  level: 'Beginner Level',
  timeCommitment: '',
  skills: '',
  tools: '',
  description: '', 
  brief: [''], 
  outcomes: '', 
  modules: [{ title: '', desc: '' }], 
  testimonials: [{ name: '', text: '' }], 
  badge: 'New',
  totalSeats: 0,
  seatsLeft: 0,
  batchStartDate: '',
  price: 0,
  originalPrice: 0,
  rightNowPrice: 0,
  rightNowValidUntil: '' 
};

export default function CourseManagerPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([
    'Generative AI',
    'Applied RAG',
    'Data Science',
    'Soft Skills',
    'Train the Trainer'
  ]);
  const [newCategoryInput, setNewCategoryInput] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Real-time listener
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'courses'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as any) }));
      setCourses(data);

      const fetchedCats = Array.from(new Set(data.map((c: any) => c.category).filter(Boolean))) as string[];
      if (fetchedCats.length > 0) {
        setCategories(prev => Array.from(new Set([...prev, ...fetchedCats])) as string[]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCat = newCategoryInput.trim();
    if (cleanCat && !categories.includes(cleanCat)) {
      setCategories([...categories, cleanCat]);
      setFormData({ ...formData, category: cleanCat });
      setNewCategoryInput('');
    }
  };

  const handleDeleteCategory = (catToDelete: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const updatedCategories = categories.filter(c => c !== catToDelete);
    setCategories(updatedCategories);
    
    // Fallback if the active category is deleted
    if (formData.category === catToDelete) {
      setFormData({ ...formData, category: updatedCategories.length > 0 ? updatedCategories[0] : '' });
    }
  };

  const handleBriefChange = (index: number, value: string) => {
    const newBrief = [...formData.brief];
    newBrief[index] = value;
    setFormData({ ...formData, brief: newBrief });
  };
  const addBriefPoint = () => setFormData({ ...formData, brief: [...formData.brief, ''] });
  const removeBriefPoint = (index: number) => setFormData({ ...formData, brief: formData.brief.filter((_, i) => i !== index) });

  const handleModuleChange = (index: number, field: string, value: string) => {
    const newModules = [...formData.modules];
    newModules[index] = { ...newModules[index], [field]: value };
    setFormData({ ...formData, modules: newModules });
  };
  const addModule = () => setFormData({ ...formData, modules: [...formData.modules, { title: '', desc: '' }] });
  const removeModule = (index: number) => setFormData({ ...formData, modules: formData.modules.filter((_, i) => i !== index) });

  const triggerEdit = (course: any) => {
    setEditingId(course.id);
    setFormData({
      ...defaultForm,
      ...course,
      category: course.category || categories[0],
      brief: course.brief?.length ? course.brief : [''],
      modules: course.modules?.length ? course.modules : [{ title: '', desc: '' }],
      testimonials: course.testimonials?.length ? course.testimonials : [{ name: '', text: '' }]
    });
    setImageFile(null); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData(defaultForm);
    setImageFile(null);
  };

  const confirmDeleteCourse = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, 'courses', deleteConfirmId));
      await deleteDoc(doc(db, 'mediaVaults', deleteConfirmId));
      if (editingId === deleteConfirmId) cancelEdit();
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeleting(false);
      setDeleteConfirmId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let currentImageUrl = formData.imageUrl;
      if (imageFile) {
        const fileRef = ref(storage, `courses/covers/${Date.now()}_${imageFile.name}`);
        await uploadBytes(fileRef, imageFile);
        currentImageUrl = await getDownloadURL(fileRef);
      }
      
      const payload = { ...formData, imageUrl: currentImageUrl, updatedAt: serverTimestamp() };

      if (editingId) {
        await setDoc(doc(db, 'courses', editingId), payload, { merge: true });
      } else {
        const newDocRef = doc(collection(db, 'courses'));
        await setDoc(newDocRef, { ...payload, createdAt: serverTimestamp() });
      }

      cancelEdit(); 
      const fileInput = document.getElementById('image-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCountdown = (targetDateString: string) => {
    if (!targetDateString) return null;
    const target = new Date(targetDateString).getTime();
    const diff = target - currentTime;
    if (diff <= 0) return null; 
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return `${h}h ${m}m ${s}s`;
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-12 relative">
       <div className="flex items-center justify-between">
         <div>
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">Course Manager</h2>
           <p className="text-slate-500 font-medium mt-1">Manage course categories, schedules, and dynamic pricing.</p>
         </div>
       </div>

       <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
         
         {/* LEFT COLUMN: THE MEGA FORM */}
         <div className="xl:col-span-5 bg-white border border-slate-200 rounded-3xl shadow-sm p-8 h-fit">
           <div className="flex items-center justify-between mb-6">
             <h3 className="text-xl font-bold text-slate-900">{editingId ? 'Edit Existing Track' : 'Deploy New Track'}</h3>
             {editingId && (
               <button type="button" onClick={cancelEdit} className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">Cancel Edit</button>
             )}
           </div>
           
           {/* MANUAL CATEGORY MANAGER */}
           <div className="mb-6 p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
             <label className="block text-xs font-bold text-blue-900 uppercase tracking-wider mb-2">Add New Category Manually</label>
             <div className="flex gap-2">
               <input 
                 type="text" 
                 value={newCategoryInput} 
                 onChange={e => setNewCategoryInput(e.target.value)} 
                 placeholder="e.g. Agentic RAG" 
                 className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:border-blue-500 outline-none text-sm font-medium bg-white"
               />
               <button 
                 type="button" 
                 onClick={handleAddCategory} 
                 className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shrink-0 transition-colors shadow-sm"
               >
                 + Add
               </button>
             </div>
           </div>

           <form onSubmit={handleSubmit} className="space-y-6">
             
             {/* SECTION 1: HEADER INFO */}
             <div className="space-y-5 p-4 bg-slate-50 rounded-2xl border border-slate-100">
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Cover Image Upload</label>
                 <input id="image-upload" type="file" accept="image/*" onChange={(e) => { if (e.target.files && e.target.files[0]) setImageFile(e.target.files[0]); }} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700" />
               </div>

               {/* ========================================= */}
               {/* RADIO PILLS: Category Selection w/ Delete */}
               {/* ========================================= */}
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Select Category</label>
                 <div className="flex flex-wrap gap-3">
                   {categories.map((cat) => (
                     <label 
                       key={cat} 
                       className={`cursor-pointer px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 flex items-center justify-center relative group ${
                         formData.category === cat 
                           ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20' 
                           : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50'
                       }`}
                     >
                       <input 
                         type="radio" 
                         name="category" 
                         value={cat} 
                         checked={formData.category === cat} 
                         onChange={e => setFormData({...formData, category: e.target.value})} 
                         className="sr-only" 
                       />
                       {cat}
                       
                       {/* Hover Delete Button */}
                       <button
                         type="button"
                         onClick={(e) => handleDeleteCategory(cat, e)}
                         className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-100 text-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm border border-red-200 hover:bg-red-600 hover:text-white hover:scale-110 z-10"
                         title="Delete Category"
                       >
                         <CloseIcon />
                       </button>
                     </label>
                   ))}
                 </div>
               </div>

               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Course Title</label>
                 <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" placeholder="Title" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Subtitle / Short Description</label>
                 <textarea required rows={2} value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm resize-none" placeholder="Subtitle" />
               </div>
               
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Instructor</label>
                 <input type="text" required value={formData.instructorName} onChange={e => setFormData({...formData, instructorName: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" />
               </div>

               {/* ========================================= */}
               {/* RADIO PILLS: Difficulty Selection         */}
               {/* ========================================= */}
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Difficulty</label>
                 <div className="flex flex-wrap gap-2">
                   {['Beginner Level', 'Intermediate Level', 'Advanced Level'].map((level) => (
                     <label 
                       key={level} 
                       className={`cursor-pointer px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 flex items-center justify-center flex-1 min-w-[120px] ${
                         formData.level === level 
                           ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20' 
                           : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50'
                       }`}
                     >
                       <input 
                         type="radio" 
                         name="level" 
                         value={level} 
                         checked={formData.level === level} 
                         onChange={e => setFormData({...formData, level: e.target.value})} 
                         className="sr-only" 
                       />
                       {level}
                     </label>
                   ))}
                 </div>
               </div>

             </div>

             {/* SECTION 2: ABOUT TAB DATA */}
             <div className="space-y-4 pt-4 border-t border-slate-100">
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Time Commitment</label>
                 <input type="text" value={formData.timeCommitment} onChange={e => setFormData({...formData, timeCommitment: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" placeholder="6 months at 10 hours a week" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Skills (Comma Separated)</label>
                 <input type="text" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" placeholder="Python, SQL" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tools (Comma Separated)</label>
                 <input type="text" value={formData.tools} onChange={e => setFormData({...formData, tools: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm" placeholder="VS Code, Tableau" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Details to Know (Main Description)</label>
                 <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm resize-none" placeholder="Full description" />
               </div>
               <div>
                 <div className="flex items-center justify-between mb-2">
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">What You'll Learn (Bullets)</label>
                   <button type="button" onClick={addBriefPoint} className="text-xs font-bold text-blue-600 hover:text-blue-700">+ Add</button>
                 </div>
                 <div className="space-y-2">
                   {formData.brief.map((point, idx) => (
                     <div key={idx} className="flex gap-2">
                       <input type="text" value={point} onChange={e => handleBriefChange(idx, e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm" placeholder={`Point ${idx + 1}`} />
                       {formData.brief.length > 1 && <button type="button" onClick={() => removeBriefPoint(idx)} className="px-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl">✕</button>}
                     </div>
                   ))}
                 </div>
               </div>
             </div>

             {/* SECTION 3: OUTCOMES TAB */}
             <div className="pt-4 border-t border-slate-100">
               <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Career Outcomes Text</label>
               <textarea rows={3} value={formData.outcomes} onChange={e => setFormData({...formData, outcomes: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm resize-none" placeholder="What careers does this prepare them for?" />
             </div>

             {/* SECTION 4: COURSES/SYLLABUS TAB */}
             <div className="pt-4 border-t border-slate-100">
                 <div className="flex items-center justify-between mb-2">
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Syllabus / Modules</label>
                   <button type="button" onClick={addModule} className="text-xs font-bold text-blue-600 hover:text-blue-700">+ Add Module</button>
                 </div>
                 <div className="space-y-3">
                   {formData.modules.map((mod, idx) => (
                     <div key={idx} className="flex flex-col gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 relative">
                       <input type="text" value={mod.title} onChange={e => handleModuleChange(idx, 'title', e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 text-sm font-bold" placeholder={`Module ${idx + 1} Title`} />
                       <textarea rows={2} value={mod.desc} onChange={e => handleModuleChange(idx, 'desc', e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 text-sm resize-none" placeholder="Module description..." />
                       {formData.modules.length > 1 && (
                         <button type="button" onClick={() => removeModule(idx)} className="absolute top-2 right-2 p-1 bg-white rounded shadow-sm text-red-500 hover:bg-red-50">✕</button>
                       )}
                     </div>
                   ))}
                 </div>
             </div>

             {/* SECTION 6: LOGISTICS & PRICING */}
             <div className="border-t border-slate-100 pt-6 space-y-5">
               
               {/* ========================================= */}
               {/* RADIO PILLS: Badge Selection              */}
               {/* ========================================= */}
               <div>
                 <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Course Badge</label>
                 <div className="flex flex-wrap gap-2">
                   {['New', 'Trending', 'Filling Fast'].map((badge) => (
                     <label 
                       key={badge} 
                       className={`cursor-pointer px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 flex items-center justify-center flex-1 min-w-[100px] ${
                         formData.badge === badge 
                           ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20' 
                           : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50'
                       }`}
                     >
                       <input 
                         type="radio" 
                         name="badge" 
                         value={badge} 
                         checked={formData.badge === badge} 
                         onChange={e => setFormData({...formData, badge: e.target.value})} 
                         className="sr-only" 
                       />
                       {badge}
                     </label>
                   ))}
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div><label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Total Seats</label><input type="number" required value={formData.totalSeats || ''} onChange={e => setFormData({...formData, totalSeats: Number(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm" /></div>
                 <div><label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Seats Left</label><input type="number" required value={formData.seatsLeft || ''} onChange={e => setFormData({...formData, seatsLeft: Number(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm" /></div>
               </div>
             </div>
             
             <div><label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Start Date</label><input type="date" required value={formData.batchStartDate} onChange={e => setFormData({...formData, batchStartDate: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm" /></div>

             <div className="p-4 bg-green-50/50 rounded-2xl border border-green-100 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <div><label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Current Cost (₹)</label><input type="number" required value={formData.price || ''} onChange={e => setFormData({...formData, price: Number(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 font-black text-green-700 text-sm bg-white shadow-sm" /></div>
                 <div><label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Actual MRP (₹)</label><input type="number" required value={formData.originalPrice || ''} onChange={e => setFormData({...formData, originalPrice: Number(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-500 text-slate-500 line-through text-sm bg-white shadow-sm" /></div>
               </div>
             </div>

             <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-200 space-y-4 relative overflow-hidden">
               <div className="flex items-center gap-2 mb-2"><ZapIcon/><h4 className="text-xs font-black text-orange-600 uppercase tracking-wider">Flash Sale Engine</h4></div>
               <div className="grid grid-cols-2 gap-4 relative z-10">
                 <div><label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Right Now Price (₹)</label><input type="number" value={formData.rightNowPrice || ''} onChange={e => setFormData({...formData, rightNowPrice: Number(e.target.value) || 0})} className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:border-orange-500 font-black text-orange-700 text-sm bg-white shadow-sm" /></div>
                 <div><label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Timer Ends At</label><input type="datetime-local" value={formData.rightNowValidUntil} onChange={e => setFormData({...formData, rightNowValidUntil: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:border-orange-500 text-sm bg-white shadow-sm" /></div>
               </div>
             </div>

             <button type="submit" disabled={isSubmitting} className={`w-full py-4 text-white font-black rounded-xl transition-all duration-300 disabled:opacity-50 mt-4 shadow-lg ${editingId ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'}`}>
               {isSubmitting ? 'Processing...' : editingId ? 'Update Course Data' : 'Publish Course'}
             </button>
           </form>
         </div>

         {/* RIGHT COLUMN: PREVIEW LIST */}
         <div className="xl:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-sm p-8">
           <h3 className="text-xl font-bold text-slate-900 mb-6">Active Platform Courses</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {courses.map((course) => {
               const countdown = getCountdown(course.rightNowValidUntil);
               const isFlashSaleActive = countdown !== null;
               const displayPrice = isFlashSaleActive ? course.rightNowPrice : course.price;
               return (
                 <div key={course.id} className="flex flex-col p-5 border border-slate-200 bg-white rounded-2xl hover:border-blue-300 hover:shadow-lg transition-all">
                   {course.imageUrl && <img src={course.imageUrl} alt={course.title} className="w-full h-32 object-cover rounded-lg mb-4 border border-slate-100" />}
                   <div className="flex items-center justify-between mb-3">
                     <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-wider rounded-md">{course.category || 'General'}</span>
                     <div className="flex items-center gap-1">
                       <button onClick={() => triggerEdit(course)} className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors"><EditIcon /></button>
                       <button onClick={() => setDeleteConfirmId(course.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><TrashIcon /></button>
                     </div>
                   </div>
                   <h4 className="font-bold text-slate-900 text-lg mb-1 leading-tight">{course.title}</h4>
                   <p className="text-xs font-medium text-slate-500 mb-4 line-clamp-2">Starts {course.batchStartDate || 'TBA'} • {course.seatsLeft}/{course.totalSeats} Seats Left</p>
                   <div className="mt-auto pt-4 border-t border-slate-100 flex items-end justify-between">
                     <div>
                       {isFlashSaleActive && <div className="flex items-center gap-1.5 mb-1 px-2 py-0.5 bg-orange-100 text-orange-700 w-fit rounded border border-orange-200"><ClockIcon/><span className="text-[10px] font-black uppercase tracking-wider tabular-nums">{countdown}</span></div>}
                       <div className="text-2xl font-black text-slate-900 flex items-baseline gap-2">₹{displayPrice}{isFlashSaleActive && course.price > course.rightNowPrice && <span className="text-xs font-bold text-slate-400 line-through">₹{course.price}</span>}</div>
                       {course.originalPrice > displayPrice && <div className="text-xs font-bold text-slate-400 line-through">MRP: ₹{course.originalPrice}</div>}
                     </div>
                     {isFlashSaleActive && <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center shrink-0"><ZapIcon/></div>}
                   </div>
                 </div>
               );
             })}
             {courses.length === 0 && <div className="col-span-full text-center py-12 text-slate-500 font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-300">No courses deployed yet.</div>}
           </div>
         </div>
       </div>

       {/* DELETE MODAL */}
       {deleteConfirmId && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4">
           <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
             <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-5"><DangerIcon /></div>
             <h3 className="text-xl font-black text-slate-900 mb-2">Delete Course?</h3>
             <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">This action cannot be undone. This will also permanently erase the linked LMS Media Vault!</p>
             <div className="flex items-center gap-3">
               <button onClick={() => setDeleteConfirmId(null)} disabled={isDeleting} className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm rounded-xl">Cancel</button>
               <button onClick={confirmDeleteCourse} disabled={isDeleting} className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-xl">{isDeleting ? 'Deleting...' : 'Yes, Delete'}</button>
             </div>
           </div>
         </div>
       )}
    </div>
  );
}