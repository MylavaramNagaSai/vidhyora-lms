"use client";
import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

// --- Premium SVG Icons ---
const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-yellow-500">
    <path fillRule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 27.35 27.35 0 002.208.036 27.46 27.46 0 002.208-.036 6.753 6.753 0 006.138-5.6.75.75 0 00-.584-.859 40.407 40.407 0 00-3.071-.543v-.858a.75.75 0 00-.75-.75H5.916a.75.75 0 00-.75.75z" clipRule="evenodd" />
    <path d="M12 14.25a1.5 1.5 0 00-1.5 1.5V21a.75.75 0 001.5 0v-5.25a.75.75 0 00-1.5 0v5.25a.75.75 0 001.5 0V15.75a1.5 1.5 0 00-1.5-1.5z" />
  </svg>
);

const RocketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-red-500">
    <path fillRule="evenodd" d="M9.315 1.575a.75.75 0 011.37 0l1.285 3.037a4.5 4.5 0 002.714 2.714l3.037 1.285a.75.75 0 010 1.37l-3.037 1.285a4.5 4.5 0 00-2.714 2.714l-1.285 3.037a.75.75 0 01-1.37 0l-1.285-3.037a4.5 4.5 0 00-2.714-2.714l-3.037-1.285a.75.75 0 010-1.37l3.037-1.285a4.5 4.5 0 002.714-2.714l1.285-3.037z" clipRule="evenodd" />
  </svg>
);

const CertificateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-green-500">
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 11.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
  </svg>
);

const CapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-amber-600">
    <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002c-.874.494-1.926.494-2.8 0l-.003-.002a49.949 49.949 0 00-9.902-3.912.75.75 0 01-.231-1.337A60.65 60.65 0 0111.7 2.805z" />
    <path d="M13.06 15.473c-1.046.59-2.28.59-3.32 0l-3.37-1.9A51.35 51.35 0 005.25 16.5v.491c0 1.954 3.023 3.538 6.75 3.538s6.75-1.584 6.75-3.538v-.491a51.35 51.35 0 00-1.12-2.928l-3.37 1.9z" />
  </svg>
);

// Fallback data in case the database is empty or still loading
const fallbackActivities = [
  { id: '1', name: 'Rahul M.', action: 'passed Gen AI Checkpoint Exam', timeAgo: 'Just now', type: 'exam', badge: 'Score 96%' },
  { id: '2', name: 'Priya S.', action: 'enrolled in Aug 15 AI Cohort', timeAgo: '2 mins ago', type: 'enroll', badge: 'Batch #12' },
  { id: '3', name: 'Anish K.', action: 'verified Certificate #V-89412', timeAgo: '5 mins ago', type: 'cert', badge: 'Verified' },
  { id: '4', name: 'Sneha P.', action: 'completed 30-Day Soft Skills Track', timeAgo: '12 mins ago', type: 'grad', badge: 'Graduated' },
];

export default function WallOfWins() {
  const [activities, setActivities] = useState<any[]>(fallbackActivities);
  const [activeLearners, setActiveLearners] = useState(342);

  // 1. Firebase Real-Time Listener
  useEffect(() => {
    // We listen to a collection named 'live_activity'
    const activityRef = collection(db, 'live_activity');
    // Order by newest first, limit to 4 to match the UI grid
    const q = query(activityRef, orderBy('timestamp', 'desc'), limit(4));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const liveData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setActivities(liveData);
      }
    }, (error) => {
      console.error("Error fetching live activity:", error);
    });

    return () => unsubscribe();
  }, []);

  // 2. Live Platform Viewers Algorithm
  // This simulates the "pulse" of a live platform by fluctuating a baseline number
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setActiveLearners(prev => {
        // Create a random fluctuation between -3 and +5
        const fluctuation = Math.floor(Math.random() * 9) - 3;
        // Keep it realistic (e.g., between 300 and 450)
        let newValue = prev + fluctuation;
        if (newValue < 310) newValue = 310 + Math.abs(fluctuation);
        if (newValue > 450) newValue = 450 - Math.abs(fluctuation);
        return newValue;
      });
    }, 4500); // Updates every 4.5 seconds

    return () => clearInterval(pulseInterval);
  }, []);

  // Helper function to render the correct icon and colors based on the activity type
  const getIconData = (type: string) => {
    switch (type) {
      case 'exam': return { icon: <TrophyIcon />, bg: 'bg-yellow-500/10' };
      case 'enroll': return { icon: <RocketIcon />, bg: 'bg-red-500/10' };
      case 'cert': return { icon: <CertificateIcon />, bg: 'bg-green-500/10' };
      case 'grad': return { icon: <CapIcon />, bg: 'bg-amber-600/10' };
      default: return { icon: <TrophyIcon />, bg: 'bg-blue-500/10' };
    }
  };

  return (
    <section className="w-full bg-[#0a1128] py-10 border-t border-slate-800 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <h2 className="text-white font-black text-lg tracking-widest uppercase">
              Wall of Wins • Live Platform Activity
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800/50 border border-slate-700/50 px-3 py-1.5 rounded-lg">
              <span className="text-emerald-400 text-xs font-black animate-pulse">●</span>
              <span className="text-slate-300 text-xs font-bold">{activeLearners} Learners Online</span>
            </div>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest hidden md:block">
              Updated Real-Time
            </span>
          </div>
        </div>

        {/* Activity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {activities.map((activity, idx) => {
            const visual = getIconData(activity.type);
            
            return (
              <div 
                key={activity.id} 
                className="bg-slate-900/50 border border-slate-800 hover:border-slate-600 rounded-2xl p-4 flex gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/20 group"
              >
                
                {/* Left Icon Area */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-white/5 ${visual.bg}`}>
                  {visual.icon}
                </div>

                {/* Right Content Area */}
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-white font-bold text-sm leading-none group-hover:text-blue-400 transition-colors">
                      {activity.name}
                    </h3>
                    {activity.badge && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-blue-600/20 text-blue-400 border border-blue-500/20 shrink-0">
                        {activity.badge}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-slate-400 text-xs font-medium leading-snug line-clamp-1 mb-1.5">
                    {activity.action}
                  </p>
                  
                  <span className="text-slate-500 text-[10px] font-bold">
                    {activity.timeAgo}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}