import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();

    const otpsRef = collection(db, 'checkout_otps');
    
    // We removed orderBy() here so Firebase doesn't crash asking for an index.
    const q = query(
      otpsRef,
      where('email', '==', email)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return NextResponse.json({ error: "No OTP found for this email" }, { status: 400 });
    }

    // Sort the OTPs using JavaScript instead to get the newest one instantly
    const allOtps = snapshot.docs.map(doc => doc.data());
    allOtps.sort((a, b) => {
      const timeA = a.createdAt ? a.createdAt.toMillis() : 0;
      const timeB = b.createdAt ? b.createdAt.toMillis() : 0;
      return timeB - timeA; // Descending (Newest first)
    });

    const latestDoc = allOtps[0];

    if (latestDoc.otp === otp) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }
  } catch (error) {
    console.error("Verification failed:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}