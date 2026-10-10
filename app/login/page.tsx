"use client";
export const dynamic = 'force-dynamic';

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

// --- Premium SVG Icons ---
const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 animate-bounce">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 shrink-0">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

// We separate the main login logic into a component to wrap in Suspense for Next.js requirements.
function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Step 1: Email | Step 2: Animation | Step 3: OTP
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  
  // Animation States
  const [countdown, setCountdown] = useState(5);
  const [dispatchStatus, setDispatchStatus] = useState("Verifying credentials...");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // AUTO-FILL EMAIL FROM CHECKOUT REDIRECT
  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  // 5-Second Dispatching Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 2 && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
        if (countdown === 4) setDispatchStatus("Generating 4-digit cryptographic OTP...");
        if (countdown === 2) setDispatchStatus("Dispatching secure code to your inbox...");
      }, 1000);
    } else if (step === 2 && countdown === 0) {
      setStep(3);
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    }
    return () => clearTimeout(timer);
  }, [step, countdown]);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;
    
    setIsLoading(true);
    setErrorMsg("");

    try {
      // 1. Verify Email Registration in Firestore
      const q = query(collection(db, 'lms_students'), where('email', '==', cleanEmail));
      const snap = await getDocs(q);

      if (snap.empty) {
        setErrorMsg("This email is not registered. Please contact support or enroll in a course.");
        setIsLoading(false);
        return;
      }

      const student = snap.docs[0].data();
      if (student.status === 'Revoked') {
        setErrorMsg("Access for this account has been revoked. Contact administration.");
        setIsLoading(false);
        return;
      }

      // 2. Call API to send OTP
      const res = await fetch('/api/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail })
      });
      
      const data = await res.json();

      if (res.ok && data.success) {
        // 3. Start 5-second animation
        setIsLoading(false);
        setCountdown(5);
        setDispatchStatus("Verifying credentials...");
        setStep(2);
      } else {
        setErrorMsg(data.error || "Access denied. Email not authorized.");
        setIsLoading(false);
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again.");
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^[0-9]*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length !== 4) return;

    setIsLoading(true);
    setErrorMsg("");
    
    try {
      const res = await fetch('/api/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: finalOtp })
      });
      
      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/portal"); 
      } else {
        setErrorMsg(data.error || "Invalid code. Please try again.");
        setOtp(["", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setErrorMsg("Verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex bg-white w-full h-screen">
      
      {/* LEFT COLUMN: Interactive Login Container */}
      <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative overflow-y-auto">
        <div className="absolute top-8 left-8 sm:left-16 lg:left-24 xl:left-32">
          <h1 className="text-3xl font-black text-blue-600 tracking-tight">Vidhyora</h1>
        </div>

        <div className="max-w-md w-full mx-auto mt-12">
          
          {/* Header Text (Hidden during animation) */}
          {step !== 2 && (
            <>
              <h2 className="text-3xl font-black text-slate-900 mb-2">
                {step === 1 ? "Welcome back." : "Check your inbox."}
              </h2>
              <p className="text-slate-500 font-medium mb-10 text-sm">
                {step === 1 
                  ? "Log in to access your live cohorts, recordings, and checkpoint exams." 
                  : `We've sent a 4-digit code to ${email}.`}
              </p>
            </>
          )}

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertIcon />
              <p className="text-sm font-bold text-red-900 leading-tight">
                {errorMsg}
              </p>
            </div>
          )}

          {/* STAGE 1: EMAIL ENTRY */}
          {step === 1 && (
            <form onSubmit={handleSendOTP} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required 
                  disabled={isLoading}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder="student@example.com" 
                  className={`w-full px-4 py-3.5 rounded-xl border focus:ring-2 outline-none transition-all font-medium text-slate-900 disabled:opacity-50 ${
                    errorMsg 
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50/50' 
                      : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/20 bg-white'
                  }`}
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-blue-500/30"
              >
                {isLoading ? "Checking Record..." : "Continue with Email"}
              </button>
            </form>
          )}

          {/* STAGE 2: 5-SECOND DISPATCHING ANIMATION */}
          {step === 2 && (
            <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-500">
              
              <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping"></div>
                <div className="w-20 h-20 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shadow-inner relative z-10">
                  <MailIcon />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black mb-3">
                <span>Dispatching in {countdown}s</span>
              </div>

              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2">
                Securing Access Token
              </h2>
              <p className="text-slate-500 font-medium text-sm mb-6 h-5">
                {dispatchStatus}
              </p>

              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-4 p-0.5 border border-slate-200">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-linear shadow-sm"
                  style={{ width: `${((5 - countdown) / 5) * 100}%` }}
                ></div>
              </div>

              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-8">
                Verifying registered address: <span className="text-slate-700 lowercase font-bold">{email}</span>
              </p>

              <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200/60 rounded-xl text-left animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
                <div className="mt-0.5"><InfoIcon /></div>
                <p className="text-xs font-medium text-amber-900 leading-relaxed">
                  <span className="font-bold">Check your Spam folder!</span> Automated security codes may sometimes be routed to junk or spam folders by your email provider.
                </p>
              </div>

            </div>
          )}

          {/* STAGE 3: OTP VERIFICATION */}
          {step === 3 && (
            <form onSubmit={handleVerifyOTP} className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-4 text-center">Enter 4-Digit Code</label>
                <div className="flex justify-center gap-4">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => { inputRefs.current[idx] = el; }}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-16 h-16 text-center text-2xl font-black text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:bg-white outline-none transition-all"
                    />
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading || otp.join("").length !== 4}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-blue-500/30 mt-4"
              >
                {isLoading ? "Verifying..." : "Sign In to Portal"}
              </button>
              
              <button 
                type="button" 
                onClick={() => {
                  setStep(1);
                  setOtp(["", "", "", ""]);
                  setErrorMsg("");
                }}
                className="w-full text-center text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors"
              >
                Use a different email
              </button>

              <p className="text-xs font-medium text-slate-500 text-center mt-6 pt-6 border-t border-slate-100">
                Can't find the code? Please check your <span className="font-bold text-slate-700">Spam/Junk</span> folder.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Cinematic Brand Hero */}
      <div className="hidden lg:flex w-1/2 h-full bg-slate-950 flex-col justify-center px-16 xl:px-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 max-w-lg">
          <div className="inline-block px-3 py-1.5 bg-blue-900/40 border border-blue-800/50 rounded-full mb-8">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Secure Student Portal</span>
          </div>

          <h2 className="text-4xl xl:text-5xl font-black text-white leading-[1.1] mb-12 tracking-tight">
            Your gateway to the top 1% tech community.
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <CheckIcon />
              </div>
              <p className="text-slate-300 font-medium">Access Live Zoom Cohorts & Premium Recordings</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <CheckIcon />
              </div>
              <p className="text-slate-300 font-medium">Network in the Invite-Only Community</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <CheckIcon />
              </div>
              <p className="text-slate-300 font-medium">Take Checkpoint Exams for Certification</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-16 xl:left-24 flex items-center gap-3 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-xl backdrop-blur-sm">
          <ShieldIcon />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Content Security Active</span>
        </div>
      </div>
    </div>
  );
}

// Wrapping the main content in a Suspense boundary fulfills Next.js 13+ requirements for useSearchParams.
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>}>
      <LoginContent />
    </Suspense>
  );
}