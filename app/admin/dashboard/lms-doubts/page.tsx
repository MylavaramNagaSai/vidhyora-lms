"use client";
import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, arrayUnion } from 'firebase/firestore';

// --- Premium Icons ---
const MessageCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>);
const ReplyIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>);

export default function LMSDoubtsManager() {
  const [doubts, setDoubts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Reply State per doubt
  const [replyTexts, setReplyTexts] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState<string | null>(null);

  // Fetch all course comments live
  useEffect(() => {
    const q = query(collection(db, 'course_comments'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedDoubts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDoubts(fetchedDoubts);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleReplyChange = (id: string, text: string) => {
    setReplyTexts(prev => ({ ...prev, [id]: text }));
  };

  const submitReply = async (doubtId: string) => {
    const text = replyTexts[doubtId];
    if (!text || !text.trim()) return;

    setIsSubmitting(doubtId);
    try {
      const doubtRef = doc(db, 'course_comments', doubtId);
      await updateDoc(doubtRef, {
        status: 'answered',
        replies: arrayUnion({
          text: text.trim(),
          isAdmin: true,
          timestamp: new Date() // Store as standard date to match firebase array requirements
        })
      });
      
      // Clear the text box for this doubt after successful send
      setReplyTexts(prev => ({ ...prev, [doubtId]: '' }));
    } catch (error) {
      console.error("Error submitting reply:", error);
      alert("Failed to submit reply.");
    } finally {
      setIsSubmitting(null);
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
          <MessageCircleIcon />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">LMS Doubts Center</h2>
          <p className="text-slate-500 font-medium mt-1">Resolve student queries from course videos in real-time.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div></div>
      ) : doubts.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
          <p className="text-slate-500 font-bold">No doubts or questions have been asked yet. Inbox zero!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {doubts.map(doubt => (
            <div key={doubt.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row">
              
              {/* Left Side: Context & Student Info */}
              <div className="w-full md:w-1/3 bg-slate-50 p-6 border-r border-slate-200 shrink-0">
                <div className="flex items-center gap-2 mb-4">
                  {doubt.status === 'answered' ? (
                    <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider rounded-md">
                      <CheckCircleIcon /> Resolved
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-amber-100 text-amber-700 border border-amber-200 text-[10px] font-black uppercase tracking-wider rounded-md">
                      Needs Reply
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-slate-900 text-sm mb-1">{doubt.studentName}</h4>
                <p className="text-xs text-slate-500 mb-6 truncate" title={doubt.studentEmail}>{doubt.studentEmail}</p>

                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Course</p>
                    <p className="text-xs font-bold text-blue-700 truncate">{doubt.courseName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Video</p>
                    <p className="text-xs font-bold text-slate-700 truncate">{doubt.videoTitle}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Asked On</p>
                    <p className="text-xs font-medium text-slate-600">{formatTime(doubt.timestamp)}</p>
                  </div>
                </div>
              </div>

              {/* Right Side: The Question & Reply Box */}
              <div className="flex-1 p-6 flex flex-col bg-white">
                <div className="flex-1">
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-wider mb-2">Student's Question:</h3>
                  <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-wrap font-medium">"{doubt.text}"</p>
                </div>

                {/* Display existing replies */}
                {doubt.replies && doubt.replies.length > 0 && (
                  <div className="mt-6 space-y-4">
                    {doubt.replies.map((reply: any, idx: number) => (
                      <div key={idx} className="bg-blue-50 border border-blue-100 rounded-xl p-4 ml-6 relative">
                        <div className="absolute -left-3 top-4 text-blue-300"><ReplyIcon /></div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-xs font-black text-blue-700 uppercase tracking-wider">Instructor Reply</span>
                          <span className="text-[10px] text-slate-400 font-medium">• {formatTime(reply.timestamp)}</span>
                        </div>
                        <p className="text-slate-700 text-sm whitespace-pre-wrap">{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Input Box */}
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-1">A</div>
                  <div className="flex-1 relative">
                    <textarea 
                      rows={2}
                      value={replyTexts[doubt.id] || ''}
                      onChange={(e) => handleReplyChange(doubt.id, e.target.value)}
                      placeholder="Type your reply here..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:bg-white resize-none"
                    />
                    <button 
                      onClick={() => submitReply(doubt.id)}
                      disabled={isSubmitting === doubt.id || !replyTexts[doubt.id]}
                      className="absolute right-2 bottom-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-colors"
                    >
                      {isSubmitting === doubt.id ? 'Sending...' : 'Send Reply'}
                    </button>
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