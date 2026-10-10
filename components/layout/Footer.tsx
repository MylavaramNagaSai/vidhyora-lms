"use client";
import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-100 pt-16 pb-8 border-t-2 border-slate-300 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden font-sans">
      
      {/* Custom Keyframes for the "Living" Floating Icons */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes icon-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-icon-float {
          animation: icon-float 3s ease-in-out infinite;
        }
      `}} />

      <div className="max-w-[1500px] mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
        
        {/* Column 1: Branding & Socials */}
        <div className="flex flex-col items-center text-center space-y-6">
          
          {/* Centered Transparent Logo */}
          <Link href="/">
            <img 
              src="/logo-removebg-preview.png" 
              alt="Vidhyora Logo" 
              className="h-16 md:h-20 w-auto object-contain cursor-pointer drop-shadow-sm transition-transform duration-500 hover:scale-105" 
            />
          </Link>
          
          <p className="text-slate-600 font-medium text-[15px] leading-relaxed px-2">
            Master your skills in AI and Technology through exclusive, live interactive Zoom cohorts.
          </p>
          
          {/* Animated Social Wave Row */}
          <div className="flex items-center justify-center gap-3 pt-2 w-full">
            
            {/* Facebook */}
            <div className="animate-icon-float" style={{ animationDelay: '0s' }}>
              <a href="https://www.facebook.com/share/1EVUou2xvm/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_10px_20px_-10px_rgba(24,119,242,0.6)]" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
            </div>

            {/* Instagram */}
            <div className="animate-icon-float" style={{ animationDelay: '0.2s' }}>
              <a href="https://www.instagram.com/kalyaniraopv?stkn=aWRhNm9ndDB6OWVo&utm_source=qr" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_10px_20px_-10px_rgba(225,48,108,0.6)]" aria-label="Instagram">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>

            {/* LinkedIn */}
            <div className="animate-icon-float" style={{ animationDelay: '0.4s' }}>
              <a href="https://www.linkedin.com/in/kalyani-p-950618411?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_10px_20px_-10px_rgba(10,102,194,0.6)]" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>

            {/* YouTube */}
            <div className="animate-icon-float" style={{ animationDelay: '0.6s' }}>
              <a href="https://youtube.com/@vidhyorainstitute?si=ozAaNL4-k9RP9ltu" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-white hover:bg-[#FF0000] hover:border-[#FF0000] transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_10px_20px_-10px_rgba(255,0,0,0.6)]" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M21.582 6.186a2.64 2.64 0 00-1.854-1.874C18.093 3.87 12 3.87 12 3.87s-6.093 0-7.728.442A2.64 2.64 0 002.418 6.186C1.984 7.842 1.984 12 1.984 12s0 4.158.434 5.814a2.64 2.64 0 001.854 1.874c1.635.442 7.728.442 7.728.442s6.093 0 7.728-.442a2.64 2.64 0 001.854-1.874c.434-1.656.434-5.814.434-5.814s0-4.158-.434-5.814zM9.98 15.116V8.884l5.96 3.116-5.96 3.116z" clipRule="evenodd" /></svg>
              </a>
            </div>

            {/* WhatsApp */}
            <div className="animate-icon-float" style={{ animationDelay: '0.8s' }}>
              <a href="https://chat.whatsapp.com/E3WtOIcaXJH9OwALR5pfZW?mode=gi_t" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_10px_20px_-10px_rgba(37,211,102,0.6)]" aria-label="WhatsApp">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.031 2.016A9.97 9.97 0 002.04 12c0 1.63.398 3.228 1.156 4.672l-1.572 5.753 5.877-1.541a9.96 9.96 0 004.53 1.082h.005c5.503 0 9.975-4.473 9.975-9.976a9.97 9.97 0 00-2.92-7.054 9.97 9.97 0 00-7.06-2.92zm0 1.677c4.58 0 8.3 3.722 8.3 8.307a8.303 8.303 0 01-8.3 8.307 8.28 8.28 0 01-4.218-1.152l-.302-.178-3.136.822.836-3.056-.195-.31A8.28 8.28 0 013.716 12c0-4.585 3.72-8.307 8.315-8.307zm4.72 11.233c-.258-.13-1.528-.754-1.764-.842-.236-.086-.41-.13-.58.13-.173.258-.668.841-.818 1.014-.15.172-.3.193-.56.064-1.393-.687-2.457-1.464-3.415-3.097-.098-.168.082-.149.336-.653.086-.172.043-.323-.021-.452-.064-.13-.58-1.398-.795-1.914-.208-.5-.42-.43-.58-.438l-.495-.008c-.172 0-.452.064-.688.323-.236.258-.903.882-.903 2.152 0 1.27.925 2.497 1.054 2.67.13.172 1.821 2.778 4.412 3.873.618.261 1.1.416 1.478.532.618.197 1.182.169 1.626.103.5-.075 1.528-.624 1.743-1.227.215-.603.215-1.119.15-1.228-.064-.107-.236-.172-.494-.301z" clipRule="evenodd" /></svg>
              </a>
            </div>

          </div>
        </div>

        {/* Column 2: Popular Cohorts */}
        <div className="space-y-6 lg:pl-6">
          <h3 className="text-lg font-black text-slate-900 tracking-wide">Live Cohorts</h3>
          <ul className="space-y-4 text-slate-600 text-[15px] font-medium">
            <li><Link href="/masteryinai" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Mastery in AI</Link></li>
            <li><Link href="/gen-ai" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Generative AI Bootcamps</Link></li>
            <li><Link href="/softskills" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Soft Skills & Leadership</Link></li>
            <li><Link href="/train-the-trainer" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Train the Trainer</Link></li>
          </ul>
        </div>

        {/* Column 3: Student Hub */}
        <div className="space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-wide">Student Hub</h3>
          <ul className="space-y-4 text-slate-600 text-[15px] font-medium">
            <li><Link href="/dashboard" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">My Learning Dashboard</Link></li>
            <li><Link href="/verify-certificate" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Verify Certificate</Link></li>
            <li><Link href="/zoom-setup" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Zoom Setup Guide</Link></li>
            <li><Link href="/faq" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Frequently Asked Questions</Link></li>
          </ul>
        </div>

        {/* Column 4: Vidhyora For Business */}
        <div className="space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-wide">For Business</h3>
          <ul className="space-y-4 text-slate-600 text-[15px] font-medium">
            <li><Link href="/corporate-training" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Corporate Training</Link></li>
            <li><Link href="/hire-graduates" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Hire Our Graduates</Link></li>
            <li><Link href="/become-instructor" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Become an Instructor</Link></li>
            <li><Link href="/partners" className="block hover:text-blue-600 hover:translate-x-1 transition-transform">Partner Program</Link></li>
          </ul>
        </div>

        {/* Column 5: System Portals */}
        <div className="space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-wide">System Access</h3>
          <div className="flex flex-col space-y-3">
            
            <Link href="/login" className="flex items-center gap-3 px-4 py-3 bg-white text-slate-700 font-bold rounded-xl border border-slate-300 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 shadow-sm hover:shadow-md transition-all active:scale-95 group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              LMS Login
            </Link>
            
            <Link href="/admin/login" className="flex items-center gap-3 px-4 py-3 bg-white text-slate-700 font-bold rounded-xl border border-slate-300 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 shadow-sm hover:shadow-md transition-all active:scale-95 group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Admin Login
            </Link>
            
            <Link href="/developer/login" className="flex items-center gap-3 px-4 py-3 bg-white text-slate-700 font-bold rounded-xl border border-slate-300 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 shadow-sm hover:shadow-md transition-all active:scale-95 group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
              Developer Login
            </Link>

          </div>
        </div>

      </div>
      
      {/* TIGHTENED BOTTOM BAR */}
      <div className="max-w-[1500px] mx-auto px-8 mt-16 pt-6 border-t border-slate-300 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 text-slate-500 text-[14px]">
          
          {/* Left: Copyright */}
          <div className="flex-1 text-center lg:text-left">
            <p className="font-medium">© 2026 Vidhyora. All rights reserved.</p>
          </div>
          
          {/* Middle: Developer Credit */}
          <div className="flex-1 text-center">
            <p className="font-medium cursor-default">
              Designed and developed by <span className="text-slate-900 font-black tracking-wider hover:text-blue-600 transition-colors cursor-pointer">Mylavaram Naga Sai</span>
            </p>
          </div>

          {/* Right: Legal Links Only */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="flex gap-6 font-bold text-slate-600">
              <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
              <Link href="/refund-policy" className="hover:text-blue-600 transition-colors">Refunds</Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}