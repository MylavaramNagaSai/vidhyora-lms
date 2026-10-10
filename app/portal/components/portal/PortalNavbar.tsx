"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

const fluidTransition = "transition-all duration-300 ease-out";

export default function PortalNavbar() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // --- SECURE LOGOUT FUNCTION ---
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // 1. Sign out from Firebase client
      if (auth) {
        await signOut(auth);
      }
      
      // 2. Clear server cookies if you have an API route
      await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
      
      // 3. Wipe all local client data
      localStorage.clear();
      sessionStorage.clear();

      // 4. SECURE REDIRECT: Uses window.location.replace instead of router.push
      // This prevents the user from clicking the "Back" button to see the cached page.
      window.location.replace('/login');
      
    } catch (error) {
      console.error("Logout Error:", error);
      window.location.replace('/login');
    }
  };

  return (
    <header className="sticky top-0 z-50 flex flex-col shadow-sm bg-white border-b border-slate-200">
      <nav className="w-full">
        <div className="max-w-[1800px] mx-auto px-4 xl:px-8 w-full flex items-center justify-between h-[80px] gap-2 xl:gap-6">
          
          {/* ========================================= */}
          {/* LEFT: BRAND LOGO & PORTAL INDICATOR       */}
          {/* ========================================= */}
          <div className="shrink-0 flex items-center gap-4 xl:gap-6">
            <Link href="/portal" className="block w-[160px] xl:w-[220px]">
              <Image 
                src="/logo.png" 
                alt="Vidhyora Logo" 
                width={350} 
                height={100} 
                priority
                className={`w-full h-auto object-contain object-left hover:opacity-80 ${fluidTransition}`}
              />
            </Link>
            
            {/* Vertical Divider & Portal Label */}
            <div className="hidden md:block w-px h-6 bg-slate-200"></div>
            <span className="hidden md:block text-[11px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
              LMS Portal
            </span>
          </div>
          
          {/* ========================================= */}
          {/* RIGHT: ACTION BUTTONS & LOGOUT            */}
          {/* ========================================= */}
          <div className="flex items-center gap-2 xl:gap-3 shrink-0">
            
            {/* Button 1: Community Hub (Blue Theme) */}
            <Link 
              href="/portal/community" 
              className={`px-3 py-2.5 xl:px-4 rounded-xl font-bold text-[12px] xl:text-[13px] text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white hover:shadow-md hover:shadow-blue-600/20 hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${fluidTransition}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <span className="hidden sm:block">Community Hub</span>
            </Link>

            {/* Button 2: View Certificates (Emerald Theme) */}
            <Link 
              href="/portal/certificates" 
              className={`px-3 py-2.5 xl:px-4 rounded-xl font-bold text-[12px] xl:text-[13px] text-emerald-600 bg-emerald-50 hover:bg-emerald-600 hover:text-white hover:shadow-md hover:shadow-emerald-600/20 hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${fluidTransition}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
              <span className="hidden sm:block">Certificates</span>
            </Link>
            
            {/* Button 3: Raise Issue (Neutral Slate Theme) */}
            <Link 
              href="/portal/support" 
              className={`px-3 py-2.5 xl:px-4 rounded-xl font-bold text-[12px] xl:text-[13px] text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:text-slate-900 hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${fluidTransition}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              <span className="hidden sm:block">Raise Issue</span>
            </Link>

            {/* Subtle Divider */}
            <div className="hidden sm:block w-px h-6 bg-slate-200 mx-1"></div>

            {/* --- SECURE LOGOUT BUTTON --- */}
            <button 
              onClick={handleLogout} 
              disabled={isLoggingOut}
              className={`px-3 py-2.5 xl:px-4 rounded-xl font-bold text-[12px] xl:text-[13px] text-red-600 bg-red-50 border border-red-100 hover:bg-red-600 hover:text-white hover:shadow-md hover:shadow-red-600/20 hover:-translate-y-0.5 flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50 ${fluidTransition}`}
            >
              {isLoggingOut ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              )}
              <span className="hidden sm:block">{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
            </button>
            
          </div>
        </div>
      </nav>
    </header>
  );
}