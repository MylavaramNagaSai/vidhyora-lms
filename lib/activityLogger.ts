import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

type ActivityType = 'exam' | 'enroll' | 'cert' | 'grad';

/**
 * Pushes a real-time event to the Wall of Wins on the homepage.
 * 
 * @param name - The student's name (e.g., "Rahul M.")
 * @param action - What they just did (e.g., "enrolled in Advanced Gen AI")
 * @param type - Controls the icon & color ('exam', 'enroll', 'cert', 'grad')
 * @param badge - The small pill text (e.g., "Verified", "Score 96%")
 */
export const logActivity = async (name: string, action: string, type: ActivityType, badge: string) => {
  try {
    await addDoc(collection(db, 'live_activity'), {
      name,
      action,
      type,
      badge,
      timestamp: serverTimestamp() // Firebase handles the exact time automatically
    });
    console.log("Activity logged successfully!");
  } catch (error) {
    console.error("Failed to log activity to Wall of Wins:", error);
  }
};