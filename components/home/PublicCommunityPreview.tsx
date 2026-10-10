"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';

// --- Premium Icons ---
const HeartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>);
const MessageIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>);
const RepostIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>);
const ShareIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>);
const LockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>);
const PinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21.1 12.3l-8.4-8.4a1 1 0 0 0-1.4 0l-1.4 1.4-4-1.4a1 1 0 0 0-1.2.3l-2.8 3.5a1 1 0 0 0 .1 1.4l4.2 3.5-5.5 5.5a1 1 0 0 0 0 1.4l1.4 1.4a1 1 0 0 0 1.4 0l5.5-5.5 3.5 4.2a1 1 0 0 0 1.4.1l3.5-2.8a1 1 0 0 0 .3-1.2l-1.4-4 1.4-1.4a1 1 0 0 0 0-1.4z"></path></svg>);

export default function PublicCommunityPreview() {
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showBlur, setShowBlur] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fetch the 6 most recent approved community posts
  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const q = query(
          collection(db, 'community_posts'), 
          where('isApproved', '==', true), 
          orderBy('createdAt', 'desc'), 
          limit(6)
        );
        const snap = await getDocs(q);
        setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching community preview:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRecentPosts();
  }, []);

  // Trigger Glass Blur Popup if they scroll too far
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      if (scrollContainerRef.current.scrollLeft > 150 && !showBlur) {
        setShowBlur(true);
      }
    }
  };

  const handleInteractionAttempt = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowBlur(true);
  };

  const formatTime = (timestamp: any) => {
    if (!timestamp) return 'Recently';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (isLoading || posts.length === 0) return null;

  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden border-t border-slate-200">
      
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* ========================================= */}
        {/* HEADER SECTION                            */}
        {/* ========================================= */}
        <div className="mb-16 md:mb-20 max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
            {/* Pulsing Status Dot */}
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Live Community Pulse
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Inside the <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Vidhyora Hub
            </span>
          </h2>
          
          <p className="text-lg text-slate-600 font-medium leading-relaxed mt-6">
            Get a sneak peek at what our elite learners and industry experts are discussing right now.
          </p>
        </div>

        {/* ========================================= */}
        {/* FEED & OVERLAY CONTAINER                  */}
        {/* ========================================= */}
        <div className="relative">
          
          {/* Right-side gradient to indicate horizontal scroll */}
          <div className="absolute top-0 right-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

          {/* HORIZONTAL SCROLLING FEED */}
          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className={`flex overflow-x-auto gap-8 pb-12 custom-scrollbar snap-x snap-mandatory ${showBlur ? 'overflow-hidden pointer-events-none' : ''}`}
          >
            {posts.map((post) => {
              // Safe Stats Calculation
              const safeLikes = Array.isArray(post.likes) ? post.likes : (Array.isArray(post.reactions) ? post.reactions : []);
              const safeReposts = Array.isArray(post.reposts) ? post.reposts : [];
              const safeComments = Array.isArray(post.comments) ? post.comments : [];
              const shareCount = typeof post.shareCount === 'number' ? post.shareCount : 0;
              
              const reactionCount = safeLikes.length;
              const repostCount = safeReposts.length;
              const topLevelComments = safeComments.length;
              const nestedRepliesCount = safeComments.reduce((acc: number, c: any) => acc + (Array.isArray(c.replies) ? c.replies.length : 0), 0);
              const totalCommentCount = topLevelComments + nestedRepliesCount;

              const displayMedia = post.mediaUrl || post.imageUrl || post.videoUrl;

              return (
                <div 
                  key={post.id} 
                  className="w-[360px] md:w-[420px] shrink-0 snap-start bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col relative transition-all duration-300 hover:shadow-2xl hover:border-blue-200 hover:-translate-y-1.5 group overflow-hidden"
                >
                  
                  {/* Subtle Hover Glow inside Card */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full pointer-events-none transition-opacity group-hover:opacity-100 opacity-0"></div>

                  {/* Badges */}
                  {post.isPinned && (
                    <div className="absolute -top-3 right-6 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-200 shadow-sm flex items-center gap-1.5 z-10">
                      <PinIcon /> Pinned by Admin
                    </div>
                  )}
                  {post.isRepost && (
                    <div className="absolute -top-3 right-6 bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-200 shadow-sm z-10">
                      Reposted
                    </div>
                  )}

                  {/* Post Header */}
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-white shrink-0 shadow-sm ${post.authorRole === 'admin' ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-slate-800'}`}>
                      {post.authorName?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm">{post.authorName}</h4>
                        {post.authorRole === 'admin' && <span className="bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-blue-100">Admin</span>}
                      </div>
                      <p className="text-[11px] font-medium text-slate-500 mt-1">{formatTime(post.createdAt)} • {post.courseRoomId === 'global' ? 'Global Community' : 'Course Room'}</p>
                    </div>
                  </div>

                  {/* Post Body */}
                  <div className="mb-6 relative z-10">
                    <p className="text-slate-700 text-[15px] font-medium leading-relaxed line-clamp-3 whitespace-pre-wrap">{post.text || post.content}</p>
                    
                    {displayMedia && (
                      <div className="mt-5 rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 h-48 relative">
                        {post.mediaType === 'video' || post.videoUrl ? (
                          <div className="w-full h-full bg-slate-900 flex items-center justify-center text-white text-sm font-bold tracking-widest uppercase relative group/video cursor-pointer" onClick={handleInteractionAttempt}>
                             <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover/video:scale-110 transition-transform">
                                ▶
                             </div>
                          </div>
                        ) : (
                          <img src={displayMedia} alt="Post Attachment" className="w-full h-full object-cover" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Push everything below this to the bottom of the card */}
                  <div className="mt-auto flex flex-col relative z-10">
                    
                    {/* --- LIVE EXACT STATS ROW --- */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-bold text-slate-500 mb-4 px-1">
                      {reactionCount > 0 && <span className="flex items-center gap-1.5">👍 {reactionCount}</span>}
                      {totalCommentCount > 0 && <span className="flex items-center gap-1.5">💬 {totalCommentCount}</span>}
                      {repostCount > 0 && <span className="flex items-center gap-1.5">🔁 {repostCount}</span>}
                      {shareCount > 0 && <span className="flex items-center gap-1.5">↗️ {shareCount}</span>}
                      {reactionCount === 0 && totalCommentCount === 0 && <span className="text-slate-400 font-medium text-xs">Be the first to interact!</span>}
                    </div>

                    {/* --- SNEAK PEEK COMMENT --- */}
                    {safeComments.length > 0 && (
                      <div className="mb-5 pt-4 border-t border-slate-100">
                        <div className="flex gap-3">
                          <div className={`w-7 h-7 rounded-full text-white flex items-center justify-center font-bold text-[10px] shrink-0 shadow-sm ${safeComments[0].authorRole === 'admin' ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-slate-800'}`}>
                            {safeComments[0].authorName?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div className="flex-1 bg-slate-50 px-4 py-2.5 rounded-xl rounded-tl-none border border-slate-100 line-clamp-2">
                            <span className="font-bold text-slate-900 text-[11px] mr-2">{safeComments[0].authorName}</span>
                            <span className="text-slate-600 text-[13px] font-medium leading-snug">{safeComments[0].text}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* --- ADMIN STYLE PILL BUTTONS --- */}
                    <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
                      <button onClick={handleInteractionAttempt} className="flex-1 flex items-center justify-center gap-2 py-2.5 text-[12px] font-bold rounded-full transition-colors border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <HeartIcon /> Love
                      </button>
                      <button onClick={handleInteractionAttempt} className="flex-1 flex items-center justify-center gap-2 py-2.5 text-[12px] font-bold rounded-full transition-colors border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <MessageIcon /> Comment
                      </button>
                      <button onClick={handleInteractionAttempt} className="flex-1 flex items-center justify-center gap-2 py-2.5 text-[12px] font-bold rounded-full transition-colors border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <RepostIcon /> Repost
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* ========================================== */}
          {/* GLASS BLUR POPUP OVERLAY */}
          {/* ========================================== */}
          {showBlur && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-50/60 backdrop-blur-sm animate-in fade-in duration-300 rounded-[2.5rem] mx-2 md:mx-0">
              <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-200 text-center max-w-lg mx-auto w-full animate-in zoom-in-95 duration-300 relative overflow-hidden">
                 
                 {/* Subtle Popup Glow */}
                 <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 blur-3xl rounded-full pointer-events-none"></div>

                 <button 
                   onClick={() => {
                     if (scrollContainerRef.current) scrollContainerRef.current.scrollLeft = 0;
                     setShowBlur(false);
                   }} 
                   className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm"
                 >
                   ✕
                 </button>

                 <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm relative z-10">
                   <LockIcon />
                 </div>
                 
                 <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 tracking-tight relative z-10">Join the Conversation</h3>
                 
                 <p className="text-slate-500 font-medium mb-10 leading-relaxed text-sm md:text-base relative z-10">
                   Join Vidhyora to express your ideas, unlock premium community access, and build your future alongside industry experts.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                   <Link 
                     href="/login" 
                     className="px-8 py-4 rounded-xl font-bold text-white bg-slate-900 hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-slate-900/10 w-full sm:w-auto"
                   >
                     Join Vidhyora Now
                   </Link>
                   <button 
                     onClick={() => {
                       if (scrollContainerRef.current) scrollContainerRef.current.scrollLeft = 0;
                       setShowBlur(false);
                     }} 
                     className="px-8 py-4 rounded-xl font-bold text-slate-700 hover:text-blue-600 hover:border-blue-200 transition-all duration-300 border-2 border-slate-200 w-full sm:w-auto bg-white"
                   >
                     Keep Browsing
                   </button>
                 </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}