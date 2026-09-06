import Link from 'next/link';
import React from 'react';

// --- Premium SVG Icons ---
const CertificateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 mb-4">
    <path d="M22 8.5V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10l8 5.5z"></path>
    <path d="M16 2v6h6"></path>
    <circle cx="12" cy="14" r="3"></circle>
  </svg>
);

const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500 mb-4">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default function QuickActionCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
      
      {/* NEW: Completed Courses & Certificates Tab */}
      <Link 
        href="/portal/completed-courses" 
        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 group"
      >
        <CertificateIcon />
        <h3 className="text-lg font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
          Completed Courses
        </h3>
        <p className="text-sm font-medium text-slate-500">
          View scores & download certificates
        </p>
      </Link>

      {/* EXISTING: Resource Vault */}
      <Link 
        href="/portal/resources" 
        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 group"
      >
        <FolderIcon />
        <h3 className="text-lg font-black text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
          Resource Vault
        </h3>
        <p className="text-sm font-medium text-slate-500">
          Download slides & code files
        </p>
      </Link>

    </div>
  );
}