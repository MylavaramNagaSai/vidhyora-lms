import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function POST(req: Request) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      studentData,
    } = await req.json();

    // 1. Verify payment authenticity using cryptographic signature
    const secret = process.env.RAZORPAY_KEY_SECRET!;
    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const generatedSignature = hmac.digest('hex');

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid payment signature. Verification failed.' }, { status: 400 });
    }

    // 2. Automate LMS student provisioning on confirmed payment
    await addDoc(collection(db, 'lms_students'), {
      studentName: studentData.name,
      email: studentData.email,
      mobile: studentData.mobile,
      age: 'N/A (Web Checkout)',
      gender: 'Not Specified',
      language: 'English',
      accessType: 'Specific Course',
      specificCourses: [studentData.courseTitle],
      duration: 'Lifetime',
      customExpiryDate: '',
      status: 'Active',
      communityAccess: true,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      provisionedAt: serverTimestamp(),
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Verification error:', error);
    return NextResponse.json({ error: error.message || 'Payment verification failed' }, { status: 500 });
  }
}