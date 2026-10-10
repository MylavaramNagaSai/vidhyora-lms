"use client";
import React from 'react';

// --- Partner Institutions Data ---
// Paths strictly match the exact filenames and case-sensitivity in your public folder
const PARTNERS = [
  { name: "Hillside Group of Institutions", logo: "/hillsidelogo.jpeg" },
  { name: "Chinmaya Vidyalaya", logo: "/Chinmaya.jpeg" },
  { name: "Dr. RVR NRI INSTITUTE OF TECHNOLOGY", logo: "/nri.png" },
  { name: "Sree Venkateswara College of Engineering", logo: "/sreevenkateswara.png" },
  { name: "Sharadha College of Management", logo: "/sharadha.png" }, // Uses fallback if not added yet
  { name: "Divyotsav Event Organizers", logo: "/DIvyotsav.jpeg" }, // Fixed case-sensitivity here
  { name: "Audisankara College of Engineering & Technology", logo: "/audishankara.png" },
  { name: "Stay India", logo: "/Stayindia.jpeg" }
];

export default function TrustedBy() {
  return (
    <section className="bg-slate-50 py-20 border-y border-slate-200 relative overflow-hidden">
      
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-[1500px] mx-auto relative z-10 flex flex-col items-center">
        
        {/* Consistent Premium Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-200/50 border border-slate-300/50 rounded-full text-slate-700 text-[10px] font-black uppercase tracking-widest mb-12 shadow-sm">
          Trusted by Leading Institutions & Organizations
        </div>

        {/* Marquee Wrapper */}
        <div className="relative w-full overflow-hidden flex items-center py-4">
          
          {/* Left and Right Fade Masks for smooth clipping */}
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-slate-50 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-slate-50 to-transparent z-20 pointer-events-none"></div>

          {/* CSS Keyframes for Seamless Marquee */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes marquee-trusted {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee-trusted {
              display: flex;
              width: max-content;
              animation: marquee-trusted 40s linear infinite;
            }
            .animate-marquee-trusted:hover {
              animation-play-state: paused;
            }
          `}} />

          {/* Scrolling Track */}
          <div className="animate-marquee-trusted flex items-center gap-8 md:gap-16 px-4">
            
            {/* Array is doubled to create the illusion of an infinite loop */}
            {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
              <div 
                key={idx} 
                className="w-[140px] flex flex-col items-center justify-start group cursor-pointer shrink-0 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Floating Logo Container */}
                <div className="w-16 h-16 mb-4 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 relative">
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} logo`} 
                    className="w-full h-full object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity"
                    onError={(e) => {
                      // Fallback: If image is missing, hide image and show the initial letter
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      e.currentTarget.nextElementSibling?.classList.add('flex');
                    }}
                  />
                  {/* Clean Fallback Initial (Hidden by default, shown if image fails) */}
                  <span className="hidden absolute inset-0 items-center justify-center w-12 h-12 m-auto rounded-full bg-white text-blue-600 font-black text-xl shadow-sm border border-slate-100">
                    {partner.name.charAt(0)}
                  </span>
                </div>

                {/* Institution Name */}
                <span className="text-[12px] font-bold text-slate-700 text-center leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 px-1">
                  {partner.name}
                </span>
              </div>
            ))}
            
          </div>
        </div>

      </div>
    </section>
  );
}