"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

// --- Premium SVG Icons ---
const SparklesIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 3v18"></path><path d="M3 12h18"></path><path d="m8.5 8.5 7 7"></path><path d="m15.5 8.5-7 7"></path></svg>);
const WhatsAppIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const LockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-emerald-500"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const ChevronDownIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export default function SignupPage() {
  // 1. Form State Management
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    linkedin: '',
    track: '',
    motivation: ''
  });

  // Custom Dropdown State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const trackOptions = [
    "Generative AI & RAG",
    "Digital Marketing",
    "Soft Skills & Leadership",
    "Train the Trainer"
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 2. Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTrackSelect = (track: string) => {
    setFormData(prev => ({ ...prev, track }));
    setIsDropdownOpen(false);
  };

  // 3. WhatsApp Submission Logic
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.track) {
      alert("Please select a Primary Area of Interest.");
      return;
    }

    const message = `*🚀 New Community Access Request*\n\n`
      + `*Name:* ${formData.firstName} ${formData.lastName}\n`
      + `*Email:* ${formData.email}\n`
      + `*LinkedIn:* ${formData.linkedin}\n`
      + `*Selected Track:* ${formData.track}\n\n`
      + `*Motivation:*\n${formData.motivation}\n\n`
      + `_Please review my profile for Vidhyora community access._`;

    const whatsappNumber = "919886629578";
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-200 overflow-hidden font-sans relative">
      
      {/* ADVANCED CUSTOM KEYFRAMES */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(1deg); }
        }
        @keyframes blob-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          33% { transform: translate(-50%, -50%) rotate(120deg) scale(1.1); }
          66% { transform: translate(-50%, -50%) rotate(240deg) scale(0.9); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-blob { animation: blob-spin 25s linear infinite; }
      `}} />

      {/* --- AMBIENT BACKGROUND --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full animate-blob mix-blend-multiply"></div>
        <div className="absolute top-[40%] right-[10%] w-[500px] h-[500px] bg-emerald-600/5 blur-[100px] rounded-full animate-blob mix-blend-multiply" style={{animationDelay: '-10s'}}></div>
        <div className="absolute -bottom-[20%] left-[40%] w-[700px] h-[700px] bg-indigo-600/10 blur-[120px] rounded-full animate-blob mix-blend-multiply" style={{animationDelay: '-15s'}}></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-20 lg:py-32 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* --- LEFT SIDE: VALUE PROP & WHATSAPP EXPLANATION --- */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center perspective-1000">
            
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 border border-blue-200 text-blue-700 font-black text-[10px] tracking-widest uppercase mb-6 rounded-full shadow-sm">
                <LockIcon /> Invite-Only Access
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
                Request Access <br/> to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Vidhyora.</span>
              </h1>
              
              <p className="text-lg text-slate-600 font-medium mb-10 leading-relaxed">
                Vidhyora is a private network of ambitious learners and industry experts. We strictly curate our cohorts to ensure high-quality networking and focused mentorship.
              </p>
            </div>

            {/* Premium WhatsApp Explainer Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden group animate-in fade-in slide-in-from-bottom-12 duration-[1000ms] delay-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 transition-transform">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-150"></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center border border-emerald-100 shadow-sm transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <WhatsAppIcon />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Dedicated WhatsApp Community</h3>
                </div>
              </div>

              <div className="space-y-4 relative z-10 text-slate-600 font-medium text-sm leading-relaxed border-l-2 border-slate-100 pl-4">
                <p>
                  To maintain the integrity of our learning environment, access to our masterclasses and resources is routed through our secure WhatsApp infrastructure.
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3 mt-4">
                  <CheckCircleIcon />
                  <p className="text-slate-700 text-sm font-bold">
                    Upon submission, your profile will be reviewed. Approved candidates will receive a secure admission link to join their designated WhatsApp Cohort Group.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* --- RIGHT SIDE: APPLICATION FORM --- */}
          <div className="w-full lg:w-7/12 animate-in fade-in zoom-in-95 duration-[1000ms] delay-300 ease-[cubic-bezier(0.23,1,0.32,1)]">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 border border-white/50 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden group hover:shadow-[0_30px_80px_-15px_rgba(37,99,235,0.15)] transition-shadow duration-700">
              
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-700"></div>

              <div className="mb-10 relative z-10">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Application Form</h2>
                <p className="text-slate-500 font-medium text-sm">Please provide accurate details for profile verification.</p>
              </div>

              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                
                {/* Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest pl-1">First Name</label>
                    <input 
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      placeholder="John"
                      className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest pl-1">Last Name</label>
                    <input 
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Doe"
                      className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest pl-1">Professional Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                {/* LinkedIn Profile */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest pl-1">LinkedIn URL (For Verification)</label>
                  <input 
                    type="url" 
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    required
                    placeholder="https://linkedin.com/in/johndoe"
                    className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400"
                  />
                </div>

                {/* CUSTOM PREMIUM DROPDOWN */}
                <div className="space-y-2 relative" ref={dropdownRef}>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest pl-1">Primary Area of Interest</label>
                  
                  {/* Dropdown Trigger */}
                  <div 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-full px-5 py-4 bg-slate-50/50 border rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                      isDropdownOpen 
                        ? 'border-blue-500 ring-4 ring-blue-500/20 bg-white' 
                        : 'border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <span className={`font-medium ${formData.track ? 'text-slate-900' : 'text-slate-400'}`}>
                      {formData.track || "Select a track..."}
                    </span>
                    <span className="text-slate-400 pointer-events-none">
                      <ChevronDownIcon isOpen={isDropdownOpen} />
                    </span>
                  </div>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top">
                      {trackOptions.map((option, idx) => (
                        <div 
                          key={idx}
                          onClick={() => handleTrackSelect(option)}
                          className={`px-5 py-4 cursor-pointer transition-colors font-medium border-b border-slate-50 last:border-0 flex items-center justify-between group ${
                            formData.track === option 
                              ? 'bg-blue-50 text-blue-700' 
                              : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                          }`}
                        >
                          {option}
                          {formData.track === option && (
                            <div className="w-2 h-2 rounded-full bg-blue-600 animate-in zoom-in"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Motivation */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest pl-1">Why do you want to join?</label>
                  <textarea 
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder="Tell us briefly about your career goals..."
                    className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400 resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  className="w-full mt-4 flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-5 rounded-2xl font-black text-lg transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_50px_rgba(37,99,235,0.5)] hover:-translate-y-1 group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Submit Request for Review <ArrowRightIcon />
                  </span>
                  <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:animate-[sweep_1s_ease-in-out_forwards]"></div>
                </button>
                
                <p className="text-center text-xs font-bold text-slate-400 mt-4">
                  By submitting, you agree to our community guidelines and privacy policy.
                </p>

              </form>
            </div>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 200%; }
        }
      `}} />
    </main>
  );
}