"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

export default function PortalNavbar() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  // We define the style once here. Now all 3 buttons will look identical!
  const navButtonClass = "h-10 px-4 flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-all duration-300 shadow-sm group";

  // --- LOGOUT FUNCTION ---
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // 1. Sign out from Firebase Client Auth
      if (auth) {
        await signOut(auth);
      }
      
      // 2. Clear any Server-side cookies (fails silently if you don't have this API route, which is fine)
      await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
      
      // 3. Clear LocalStorage and SessionStorage to wipe cached states
      localStorage.clear();
      sessionStorage.clear();

      // 4. Force redirect back to login
      router.push('/login');
    } catch (error) {
      console.error("Logout Error:", error);
      router.push('/login'); // Redirect anyway as a fallback
    }
  };

  return (
    <nav className="bg-[#0b1120] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800/50">
      {/* Left Side: Brand and Portal Name */}
      <div className="flex items-center gap-3">
        <Link href="/portal" className="text-xl font-bold text-blue-500 tracking-tight">Vidhyora</Link>
        <span className="text-slate-600">|</span>
        <span className="text-sm font-semibold text-slate-200">LMS Portal</span>
      </div>
      
      {/* Right Side: Action Buttons and Profile */}
      <div className="flex items-center gap-3">
        
        {/* Button 1: Community Hub */}
        <Link href="/portal/community" className={navButtonClass}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          Community Hub
        </Link>

        {/* Button 2: View Certificates */}
        <Link href="/portal/certificates" className={navButtonClass}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
            <circle cx="12" cy="8" r="7"></circle>
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
          </svg>
          View Certificates
        </Link>
        
        {/* Button 3: Raise Issue */}
        <Link href="/portal/support" className={navButtonClass}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          Raise Issue
        </Link>

        {/* Subtle Divider */}
        <div className="w-px h-6 bg-slate-700 mx-1"></div>

        {/* Profile Avatar */}
        <div className="h-10 w-10 rounded-full bg-blue-900/50 border border-blue-500 text-blue-400 flex items-center justify-center font-bold text-sm cursor-default transition-colors shrink-0">
          M
        </div>

        {/* --- NEW LOGOUT BUTTON --- */}
        <button 
          onClick={handleLogout} 
          disabled={isLoggingOut}
          title="Sign Out completely"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 border border-slate-700 text-slate-400 hover:bg-red-500 hover:border-red-500 hover:text-white transition-all shadow-sm ml-1 disabled:opacity-50 shrink-0"
        >
          {isLoggingOut ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          )}
        </button>
        
      </div>
    </nav>
  );
}