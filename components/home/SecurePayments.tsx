import React from 'react';

// --- Premium SVG Icons ---
const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <polyline points="9 12 11 14 15 10"></polyline>
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#3395FF] shrink-0">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const TicketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
    <line x1="12" y1="9" x2="12" y2="15"></line>
  </svg>
);

export default function SecurePayments() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Sleek Light Card Container */}
        <div className="bg-slate-50 rounded-[2rem] p-8 md:p-12 border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative overflow-hidden">
          
          {/* Decorative background blur */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-3xl rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>

          {/* Left Side: Text Content */}
          <div className="flex-1 space-y-4 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-md text-[10px] font-black uppercase tracking-widest mb-2 shadow-sm border border-emerald-200/50">
              <ShieldCheckIcon />
              256-bit Encryption Active
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Secure Checkout & Hybrid Pricing
            </h2>
            <p className="text-slate-500 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Choose between Live Interactive Cohorts or Recorded Access. All payments are securely processed with military-grade encryption standards.
            </p>
          </div>

          {/* Right Side: Trust Badges */}
          <div className="flex-none flex items-center justify-center gap-6 md:gap-10 flex-wrap relative z-10">
            
            {/* Razorpay Badge */}
            <div className="flex flex-col items-center gap-3">
              <div className="px-6 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-2.5 group cursor-default">
                <div className="group-hover:-translate-y-0.5 transition-transform">
                  <LockIcon />
                </div>
                <span className="font-black text-[#0B1221] text-2xl tracking-tighter">
                  <span className="text-[#3395FF]">Razor</span>pay
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                100% Secure Gateway
              </span>
            </div>
            
            {/* Vertical Divider */}
            <div className="hidden md:block w-px h-16 bg-slate-200"></div>

            {/* Coupons Badge */}
            <div className="flex flex-col items-center gap-3">
               <div className="flex items-center gap-3 px-6 py-4 bg-blue-50 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow group cursor-default">
                 <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-inner group-hover:-translate-y-0.5 transition-transform">
                   <TicketIcon />
                 </div>
                 <span className="font-black text-slate-900 text-lg">
                   Coupons Accepted
                 </span>
               </div>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                 Apply at Checkout
               </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}