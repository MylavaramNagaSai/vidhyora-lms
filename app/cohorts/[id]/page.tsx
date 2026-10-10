"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

// --- Premium SVG Icons ---
const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);
const UserIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);
const ArrowLeftIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>);
const CheckIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><polyline points="20 6 9 17 4 12"></polyline></svg>);

const fluidTransition = "transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]";

export default function CohortDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [cohort, setCohort] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Modal & Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    if (!id) return;
    const fetchCohortDetails = async () => {
      try {
        const res = await fetch("/api/cohorts");
        if (!res.ok) throw new Error("Failed to fetch API");
        const data = await res.json();
        const matchedCohort = data.find((c: any) => c.id === id);
        if (matchedCohort) setCohort(matchedCohort);
      } catch (error) {
        console.error("Error fetching cohort:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCohortDetails();
  }, [id]);

  const handleReserveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("loading");

    try {
      // 1. Optional Firestore save
      try {
        await addDoc(collection(db, "cohort_reservations"), {
          cohortId: id,
          cohortTitle: cohort.title,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          reservedAt: new Date(),
          status: "Redirected to WhatsApp"
        });
      } catch (fbError) {
        console.warn("Firestore write skipped.", fbError);
      }

      // 2. Construct WhatsApp Message
      // Replace with your actual WhatsApp phone number (Include country code, e.g., 919876543210)
      const adminWhatsAppNumber = "918897988001"; 

      const waMessage = `Hello Vidhyora Team,\n\nI would like to reserve my seat for the upcoming cohort.\n\n*Reservation Details:*\n👤 *Name:* ${formData.name}\n📧 *Email:* ${formData.email}\n📱 *Phone:* ${formData.phone}\n🎓 *Cohort:* ${cohort.title}\n\nPlease confirm my spot!`;

      // 3. Open WhatsApp link with pre-filled message
      const encodedMessage = encodeURIComponent(waMessage);
      const whatsappUrl = `https://wa.me/${adminWhatsAppNumber}?text=${encodedMessage}`;

      // 4. Reset & Close Modal
      setIsModalOpen(false);
      setSubmitStatus("idle");
      setFormData({ name: "", email: "", phone: "" });

      // Redirect user to WhatsApp
      window.open(whatsappUrl, "_blank");

    } catch (error) {
      console.error("Error saving reservation:", error);
      setSubmitStatus("error");
      alert("Something went wrong. Please try again.");
    }
  };

  const learningOutcomes = cohort?.learningOutcomes || [
    "Master the core concepts and advanced practical applications.",
    "Build real-world projects to showcase your skills to employers.",
    "Participate in live Q&A sessions to resolve doubts instantly.",
    "Gain exclusive access to post-cohort community resources."
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-bold tracking-wide animate-pulse">Loading Details...</p>
      </div>
    );
  }

  if (!cohort) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 mb-4">?</div>
        <h1 className="text-3xl font-black text-slate-900 mb-2">Cohort Not Found</h1>
        <p className="text-slate-500 mb-6">This session may have been removed or the link is invalid.</p>
        <button onClick={() => router.push("/")} className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">Return Home</button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-24 pt-8">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8">
        
        {/* Back Button */}
        <button 
          onClick={() => router.back()} 
          className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 mb-8 transition-colors"
        >
          <div className={`group-hover:-translate-x-1 ${fluidTransition}`}><ArrowLeftIcon /></div>
          Back to Courses
        </button>

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
          
          {/* LEFT COLUMN: MAIN CONTENT */}
          <div className="flex-1 w-full min-w-0">
            
            {/* Header Info */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-100 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">{cohort.status || "Live & Upcoming"}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">{cohort.title}</h1>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-10">{cohort.description}</p>
            
            {/* Featured Image */}
            <div className="w-full aspect-[16/9] relative rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-200/60 mb-12">
              <Image 
                src={cohort.imageUrl || "/imgg1.jpeg"} 
                alt={cohort.title} 
                fill 
                className="object-cover" 
              />
            </div>

            {/* Quick Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><UserIcon /></div>
                <div><p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">Instructor</p><p className="font-bold text-slate-900 leading-tight">{cohort.instructor}</p></div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0"><CalendarIcon /></div>
                <div><p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">Start Date</p><p className="font-bold text-slate-900 leading-tight">{cohort.date}</p></div>
              </div>
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0"><ClockIcon /></div>
                <div><p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">Time (IST)</p><p className="font-bold text-slate-900 leading-tight">{cohort.time}</p></div>
              </div>
            </div>

            {/* What you will learn Section */}
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-sm mb-12">
              <h3 className="text-2xl font-black text-slate-900 mb-6">What you'll learn</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {learningOutcomes.map((outcome: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0"><CheckIcon /></div>
                    <p className="text-slate-600 font-medium leading-relaxed">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: STICKY RESERVATION SIDEBAR */}
          <div className="w-full lg:w-[380px] shrink-0 sticky top-8 lg:top-28 z-20">
            <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 blur-3xl rounded-full pointer-events-none"></div>
               
               <h3 className="text-3xl font-black text-white mb-2 relative z-10">Reserve your seat</h3>
               <p className="text-sm text-slate-400 mb-8 relative z-10 leading-relaxed">
                 Spots are strictly limited to ensure interactive Q&A sessions. Secure your access now.
               </p>
               
               <div className="bg-slate-800/50 rounded-2xl p-5 mb-8 border border-slate-700/50 relative z-10">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-slate-400 font-bold text-sm">Access</span>
                    <span className="text-emerald-400 font-black text-sm">Free</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-bold text-sm">Format</span>
                    <span className="text-white font-bold text-sm">Live Interactive</span>
                  </div>
               </div>

               <div className="relative z-10 pb-2">
                 <button 
                    onClick={() => setIsModalOpen(true)}
                    className={`w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-lg rounded-xl shadow-lg shadow-blue-600/30 hover:-translate-y-1 active:translate-y-0.5 active:scale-95 ${fluidTransition}`}
                  >
                   Reserve Seat Now
                 </button>
                 
                 <p className="text-center text-xs font-bold text-slate-500 mt-5 uppercase tracking-widest">
                   Takes less than 30 seconds
                 </p>
               </div>
            </div>
          </div>

        </div>
      </div>

      {/* RESERVATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => submitStatus !== 'loading' && setIsModalOpen(false)}></div>
          
          <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-slate-900">Secure Your Spot</h3>
                <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">✕</button>
              </div>
              
              <form onSubmit={handleReserveSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mobile Number</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900" placeholder="+91 98765 43210" />
                </div>

                <button 
                  type="submit" 
                  disabled={submitStatus === "loading"}
                  className="w-full mt-4 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-xl shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0 disabled:active:scale-100"
                >
                  {submitStatus === "loading" ? (
                    <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Opening WhatsApp...</>
                  ) : "Confirm Reservation"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}