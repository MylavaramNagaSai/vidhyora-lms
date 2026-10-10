import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="bg-white py-24 border-t-2 border-slate-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        
        {/* Premium Floating Card Container */}
        <div className="relative w-full rounded-[3rem] bg-blue-600 overflow-hidden shadow-2xl shadow-blue-600/20 px-8 py-20 md:py-24 text-center border border-blue-500">

          {/* Decorative Inner Glows (Apple-style abstract lighting) */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/10 blur-[100px] rounded-full transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-900/40 blur-[100px] rounded-full transform translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Ready to start your learning journey?
            </h2>
            
            <p className="text-lg md:text-xl text-blue-100 font-medium max-w-2xl mx-auto">
              Join thousands of learners achieving their career goals with Vidhyora.
            </p>
            
            <div className="pt-6">
              <Link 
                href="/signup" 
                className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-white text-blue-600 font-black text-lg rounded-2xl hover:bg-slate-50 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-black/10 active:scale-95 group"
              >
                Join Vidhyora
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}