"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, deleteDoc, doc, updateDoc, where, getDocs } from "firebase/firestore";
import Link from "next/link";

import StudentPostCard from "./components/StudentPostCard";
import CreatePostStudent from "./components/CreatePostStudent";
import RoomsSidebar from "./components/RoomsSidebar";
import { Post, CurrentUser } from "./types";

const LockIconLg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300 mb-4 mx-auto"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);

export default function StudentCommunityPage() {
  const router = useRouter();
  
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [activeRoomId, setActiveRoomId] = useState<string>("global");
  const [availableRooms, setAvailableRooms] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLocked, setIsLocked] = useState(false);

  // Tab State
  const [activeTab, setActiveTab] = useState<'feed' | 'pending' | 'approved'>('feed');

  // Posts State
  const [globalFeedPosts, setGlobalFeedPosts] = useState<Post[]>([]);
  const [myPendingPosts, setMyPendingPosts] = useState<Post[]>([]);
  const [myApprovedPosts, setMyApprovedPosts] = useState<Post[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // 1. Auth and Room Fetch
  useEffect(() => {
    const authAndFetch = async () => {
      try {
        const authRes = await fetch('/api/auth/me');
        if (!authRes.ok) return router.push('/login');
        const { email } = await authRes.json();

        const studentQ = query(collection(db, 'lms_students'), where('email', '==', email));
        const studentSnap = await getDocs(studentQ);
        
        if (studentSnap.empty || studentSnap.docs[0].data().communityAccess !== true) {
          setIsLocked(true); 
          setIsLoading(false); 
          return; 
        }

        const studentData = studentSnap.docs[0].data();
        setCurrentUser({ id: studentSnap.docs[0].id, name: studentData.studentName || "Student", role: "student" });

        const vaultsQuery = query(collection(db, 'mediaVaults'), where('status', '==', 'Published'));
        const vaultsSnap = await getDocs(vaultsQuery);
        
        const allowedRooms: any[] = [];
        vaultsSnap.forEach(doc => {
          const roomData = doc.data();
          if (studentData.accessType === 'Full Platform Bundle' || (studentData.specificCourses && studentData.specificCourses.includes(roomData.name))) {
            allowedRooms.push({ id: doc.id, ...roomData });
          }
        });
        setAvailableRooms(allowedRooms);
      } catch (err) {
        console.error(err); 
        router.push('/portal');
      } finally {
        setIsLoading(false);
      }
    };
    authAndFetch();
  }, [router]);

  // 2. Global Feed Subscription
  useEffect(() => {
    if (isLocked || !currentUser) return;
    const qApproved = activeRoomId === "global" 
      ? query(collection(db, "community_posts"), where("isApproved", "==", true), orderBy("createdAt", "desc"))
      : query(collection(db, "community_posts"), where("courseRoomId", "==", activeRoomId), where("isApproved", "==", true), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(qApproved, (snapshot) => {
      const feedPosts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Post[];
      setGlobalFeedPosts(feedPosts.sort((a, b) => (a.isPinned === b.isPinned ? 0 : a.isPinned ? -1 : 1)));
    });
    return () => unsubscribe();
  }, [activeRoomId, isLocked, currentUser]);

  // 3. User's Personal Posts Subscription (For Pending and Approved Tabs)
  useEffect(() => {
    if (isLocked || !currentUser) return;
    const qMyPosts = query(collection(db, "community_posts"), where("authorId", "==", currentUser.id));

    const unsubscribe = onSnapshot(qMyPosts, (snapshot) => {
      const allMy = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Post[];
      
      const myDrafts = allMy.filter(p => p.isDraft);
      if (myDrafts.length > 0 && !editingPost) setEditingPost(myDrafts[0]);

      setMyPendingPosts(allMy.filter(p => !p.isApproved).sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0)));
      setMyApprovedPosts(allMy.filter(p => p.isApproved).sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0)));
    });
    return () => unsubscribe();
  }, [currentUser, isLocked]);

  // Action Logic
  const handleEditRequest = async (post: Post) => {
    await updateDoc(doc(db, "community_posts", post.id), { isDraft: true });
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = async () => {
    if (editingPost) {
      await updateDoc(doc(db, "community_posts", editingPost.id), { isDraft: false });
      setEditingPost(null);
    }
  };

  const handleDeletePost = async (post: Post) => {
    if (window.confirm("Delete this post permanently?")) await deleteDoc(doc(db, "community_posts", post.id));
  };

  if (isLoading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div></div>;

  if (isLocked) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-12 max-w-lg w-full text-center shadow-sm">
        <LockIconLg />
        <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Community Hub Locked</h2>
        <p className="text-slate-500 font-medium leading-relaxed mb-8">Your account does not currently have access to the Vidhyora Community Hub.</p>
        <Link href="/portal" className="inline-block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md shadow-blue-600/20">Return to Dashboard</Link>
      </div>
    </div>
  );

  if (!currentUser) return null;

  const postsToRender = activeTab === 'feed' ? globalFeedPosts : activeTab === 'pending' ? myPendingPosts : myApprovedPosts;

  return (
    // MATCHED ADMIN WIDTH: max-w-[1400px] instead of 1200px
    <div className="w-full max-w-[1400px] mx-auto px-6 py-12 space-y-8 relative">
       
       <div className="flex items-center justify-between mb-8">
         <div>
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">Community Hub</h2>
           <p className="text-slate-500 font-medium mt-1">Engage with peers, share progress, and join discussions.</p>
         </div>
       </div>

       {/* IDENTICAL 3-6-3 GRID LAYOUT */}
       <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
         
         {/* LEFT COLUMN: Sidebar (3 Cols) */}
         <div className="xl:col-span-3">
           <RoomsSidebar activeRoomId={activeRoomId} setActiveRoomId={setActiveRoomId} availableRooms={availableRooms} />
         </div>

         {/* MIDDLE COLUMN: Feed (6 Cols) */}
         <div className="xl:col-span-6 space-y-6">
           
           {(activeTab === 'feed' || editingPost) && (
             <CreatePostStudent currentUser={currentUser} activeRoomId={activeRoomId} editingPost={editingPost} onCancelEdit={handleCancelEdit} />
           )}
           
           <div className="space-y-6">
             {postsToRender.map(post => (
               <StudentPostCard key={post.id} post={post} currentUser={currentUser} onDeleteAction={handleDeletePost} onEditAction={handleEditRequest} />
             ))}

             {postsToRender.length === 0 && (
               <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
                 <h3 className="text-xl font-bold text-slate-900 mb-2">It's quiet in here</h3>
                 <p className="text-slate-500 font-medium text-sm">
                   {activeTab === 'feed' && "No posts in this specific room yet. Be the first to start the conversation!"}
                   {activeTab === 'pending' && "You don't have any posts waiting for approval."}
                   {activeTab === 'approved' && "You don't have any approved posts yet. Share something on the Global Feed!"}
                 </p>
               </div>
             )}
           </div>
         </div>

         {/* RIGHT COLUMN: Status Widgets (3 Cols) */}
         <div className="xl:col-span-3 space-y-6 sticky top-6">
           
           {/* Widget 1: Post Activity (Replaces the inline tabs) */}
           <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
             <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
               <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">My Post Activity</h3>
             </div>
             
             <div className="space-y-2">
               <button 
                 onClick={() => setActiveTab('feed')} 
                 className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${activeTab === 'feed' ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-slate-50 text-slate-600 font-medium text-sm'}`}
               >
                 <span>Global Feed</span>
               </button>
               
               <button 
                 onClick={() => setActiveTab('pending')} 
                 className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${activeTab === 'pending' ? 'bg-amber-50 text-amber-700 font-bold' : 'hover:bg-slate-50 text-slate-600 font-medium text-sm'}`}
               >
                 <span>Pending Review</span>
                 {myPendingPosts.length > 0 ? (
                   <span className="bg-amber-200 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-md">{myPendingPosts.length} Needs Review</span>
                 ) : (
                   <span className="bg-slate-100 text-slate-400 text-[10px] font-black px-2 py-0.5 rounded-md">0 Pending</span>
                 )}
               </button>

               <button 
                 onClick={() => setActiveTab('approved')} 
                 className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${activeTab === 'approved' ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-slate-50 text-slate-600 font-medium text-sm'}`}
               >
                 <span>My Approved Posts</span>
                 <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-2 py-0.5 rounded-md">{myApprovedPosts.length}</span>
               </button>
             </div>
           </div>

           {/* Widget 2: Live Members Placeholder */}
           <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
             <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
               <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Live Members</h3>
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
             </div>
             <div className="text-center py-6">
                <p className="text-sm font-medium text-slate-400">Connecting to platform...</p>
             </div>
           </div>

         </div>
         
       </div>
    </div>
  );
}