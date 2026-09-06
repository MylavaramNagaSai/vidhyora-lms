"use client";
import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';

// --- Premium Icons ---
const LifeBuoyIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"></line><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"></line><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"></line><line x1="14.83" y1="9.17" x2="18.36" y2="5.64"></line><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"></line></svg>);
const LinkIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>);

export default function HelpdeskManager() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // States for updating
  const [replyText, setReplyText] = useState<{[key: string]: string}>({});
  const [statusValues, setStatusValues] = useState<{[key: string]: string}>({});
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  // Fetch all tickets live
  useEffect(() => {
    const q = query(collection(db, 'support_tickets'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedTickets = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTickets(fetchedTickets);
      
      // Initialize local state for selects and textareas
      const initialStatus: {[key: string]: string} = {};
      const initialReplies: {[key: string]: string} = {};
      // NEW STRICTLY TYPED CODE
fetchedTickets.forEach((t: any) => {
  initialStatus[t.id] = t.status;
  initialReplies[t.id] = t.adminReply || '';
});
      setStatusValues(initialStatus);
      setReplyText(initialReplies);
      
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdateTicket = async (ticketId: string) => {
    setIsUpdating(ticketId);
    try {
      const ticketRef = doc(db, 'support_tickets', ticketId);
      await updateDoc(ticketRef, {
        status: statusValues[ticketId],
        adminReply: replyText[ticketId]
      });
    } catch (error) {
      console.error("Error updating ticket:", error);
      alert("Failed to update ticket.");
    } finally {
      setIsUpdating(null);
    }
  };

  const formatTime = (timestamp: any) => {
    if (!timestamp) return 'Unknown time';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-slate-200 pb-6">
        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shadow-inner border border-blue-100">
          <LifeBuoyIcon />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Helpdesk & Tickets</h2>
          <p className="text-slate-500 font-medium mt-1">Manage technical support issues raised by students.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div></div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
          <p className="text-slate-500 font-bold">No support tickets currently active.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {tickets.map(ticket => (
            <div key={ticket.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row">
              
              {/* Left Side: Context & Student Info */}
              <div className="w-full md:w-1/3 bg-slate-50 p-6 border-r border-slate-200 shrink-0">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2.5 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider rounded-md">
                    {ticket.ticketId}
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 text-sm mb-1">{ticket.studentName}</h4>
                <p className="text-xs text-slate-500 mb-6 truncate" title={ticket.studentEmail}>{ticket.studentEmail}</p>

                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Location</p>
                    <p className="text-xs font-bold text-blue-700 mt-0.5">{ticket.issueLocation}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Submitted On</p>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">{formatTime(ticket.timestamp)}</p>
                  </div>
                  {ticket.mediaUrl && (
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Attached Media</p>
                      <a href={ticket.mediaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
                        <LinkIcon /> View Attachment
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: The Issue & Resolution Controls */}
              <div className="flex-1 p-6 flex flex-col bg-white">
                <div className="flex-1 mb-6">
                  <h3 className="text-lg font-black text-slate-900 tracking-tight mb-2">{ticket.issueTitle}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap font-medium p-4 bg-slate-50 rounded-xl border border-slate-100">
                    "{ticket.issueDescription}"
                  </p>
                </div>

                {/* Resolution Controls */}
                <div className="border-t border-slate-100 pt-6">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Resolution Panel</h3>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-full sm:w-1/3">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Update Status</label>
                      <select 
                        value={statusValues[ticket.id]} 
                        onChange={(e) => setStatusValues({...statusValues, [ticket.id]: e.target.value})}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm font-bold bg-white"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </div>

                    <div className="w-full sm:w-2/3">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Admin Reply (Visible to Student)</label>
                      <div className="flex flex-col gap-2">
                        <textarea 
                          rows={2}
                          value={replyText[ticket.id]}
                          onChange={(e) => setReplyText({...replyText, [ticket.id]: e.target.value})}
                          placeholder="Type resolution notes here..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm font-medium resize-none"
                        />
                        <button 
                          onClick={() => handleUpdateTicket(ticket.id)}
                          disabled={isUpdating === ticket.id}
                          className="self-end bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors shadow-md shadow-blue-600/20"
                        >
                          {isUpdating === ticket.id ? 'Updating...' : 'Save & Update Ticket'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}