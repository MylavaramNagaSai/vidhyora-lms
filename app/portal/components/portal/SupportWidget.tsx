"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

// --- Icons ---
const MessageCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>);
const ArrowRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-1 inline"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>);

export default function SupportWidget() {
  const [tickets, setTickets] = useState<any[]>([]);

  useEffect(() => {
    const fetchMyTickets = async () => {
      const authRes = await fetch('/api/auth/me');
      if (!authRes.ok) return;
      const { email } = await authRes.json();

      const q = query(
        collection(db, 'support_tickets'), 
        where('studentEmail', '==', email),
        orderBy('timestamp', 'desc')
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        setTickets(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });

      return () => unsubscribe();
    };
    fetchMyTickets();
  }, []);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
      
      {/* Primary Open Ticket Area */}
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <MessageCircleIcon />
        </div>
        <h3 className="text-lg font-black text-slate-900 mb-1">Need Technical Help?</h3>
        <p className="text-sm font-medium text-slate-500 mb-4">Our TA team is online right now.</p>
        <Link href="/portal/support" className="inline-block text-xs font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">
          Open Support Ticket <ArrowRightIcon />
        </Link>
      </div>

      {/* Live Ticket History */}
      {tickets.length > 0 && (
        <div className="border-t border-slate-100 pt-5">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Your Recent Tickets</h4>
          <div className="space-y-3">
            {tickets.map(ticket => (
              <div key={ticket.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-slate-900">{ticket.ticketId}</span>
                  <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                    ticket.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' :
                    ticket.status === 'In Progress' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-200 text-slate-600'
                  }`}>
                    {ticket.status === 'Resolved' ? <CheckCircleIcon /> : <ClockIcon />} 
                    {ticket.status}
                  </span>
                </div>
                
                <p className="text-xs font-bold text-slate-700 truncate">{ticket.issueTitle}</p>
                
                {ticket.adminReply && (
                  <div className="mt-2 p-2 bg-blue-50 border border-blue-100 rounded-lg">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-wider mb-0.5">Admin Reply:</p>
                    <p className="text-xs font-medium text-slate-700 leading-snug">{ticket.adminReply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}