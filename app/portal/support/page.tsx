"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// --- Premium Icons ---
const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>);
const HelpIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>);
const UploadIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>);

export default function RaiseIssuePage() {
  const router = useRouter();
  
  const [studentDetails, setStudentDetails] = useState<{email: string, name: string} | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [issueTitle, setIssueTitle] = useState("");
  const [issueLocation, setIssueLocation] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [mediaFile, setMediaFile] = useState<File | null>(null);

  useEffect(() => {
    const authenticate = async () => {
      try {
        const authRes = await fetch('/api/auth/me'); 
        if (!authRes.ok) return router.push('/login');
        const authData = await authRes.json();
        setStudentDetails({ email: authData.email, name: authData.name || authData.email.split('@')[0] });
      } catch (error) {
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };
    authenticate();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentDetails || !issueTitle || !issueDescription) return;

    setIsSubmitting(true);
    try {
      let uploadedMediaUrl = "";

      // 1. Upload File if attached
      if (mediaFile) {
        const fileRef = ref(storage, `support_tickets/${Date.now()}_${mediaFile.name}`);
        await uploadBytes(fileRef, mediaFile);
        uploadedMediaUrl = await getDownloadURL(fileRef);
      }

      // 2. Generate 5-Digit Ticket ID
      const ticketId = `TK-${Math.floor(10000 + Math.random() * 90000)}`;

      // 3. Save to Firestore
      await addDoc(collection(db, 'support_tickets'), {
        ticketId,
        studentEmail: studentDetails.email,
        studentName: studentDetails.name,
        issueTitle,
        issueLocation,
        issueDescription,
        mediaUrl: uploadedMediaUrl,
        status: 'Open',
        adminReply: '',
        timestamp: serverTimestamp()
      });

      // Redirect back to portal dashboard
      router.push('/portal');
    } catch (error) {
      console.error("Error submitting ticket:", error);
      alert("Failed to submit issue. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div></div>;

  return (
    <main className="max-w-[800px] mx-auto px-6 py-12 bg-slate-50 min-h-screen">
      <Link href="/portal" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors mb-8">
        <ArrowLeftIcon /> Back to Dashboard
      </Link>

      <div className="mb-10 flex items-center gap-4">
        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center shadow-inner border border-blue-200 shrink-0">
          <HelpIcon />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Raise an Issue</h1>
          <p className="text-slate-500 font-medium mt-1">Submit a detailed report to our technical support team.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
        
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Issue Title</label>
          <input required type="text" value={issueTitle} onChange={e => setIssueTitle(e.target.value)} placeholder="e.g. Video not loading on Module 3" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-bold text-slate-900 text-sm bg-slate-50 focus:bg-white transition-colors" />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Where did you face this issue?</label>
          <input required type="text" value={issueLocation} onChange={e => setIssueLocation(e.target.value)} placeholder="e.g. Generative AI Course - Video 3" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm bg-slate-50 focus:bg-white transition-colors" />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Detailed Description</label>
          <textarea required rows={5} value={issueDescription} onChange={e => setIssueDescription(e.target.value)} placeholder="Please describe exactly what happened..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium text-slate-900 text-sm bg-slate-50 focus:bg-white transition-colors resize-none" />
        </div>

        <div className="border-t border-slate-100 pt-6">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Attach Screenshot or Video (Optional)</label>
          <div className="flex items-center gap-4">
            <input type="file" id="media-upload" accept="image/*,video/*" onChange={(e) => { if (e.target.files && e.target.files[0]) setMediaFile(e.target.files[0]); }} className="hidden" />
            <label htmlFor="media-upload" className={`cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border transition-colors ${mediaFile ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'}`}>
              <UploadIcon /> {mediaFile ? mediaFile.name : 'Upload File'}
            </label>
            {mediaFile && <button type="button" onClick={() => setMediaFile(null)} className="text-xs font-bold text-red-500 hover:underline">Remove</button>}
          </div>
        </div>

        <div className="pt-4">
          <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-black py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all">
            {isSubmitting ? 'Submitting Ticket...' : 'Submit Support Ticket'}
          </button>
        </div>
      </form>
    </main>
  );
}