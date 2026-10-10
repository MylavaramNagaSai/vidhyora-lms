import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const otp = Math.floor(1000 + Math.random() * 9000).toString(); // Generate 4-digit OTP

    // 1. Save OTP to Firebase for verification later
    await addDoc(collection(db, 'checkout_otps'), {
      email,
      otp,
      createdAt: serverTimestamp(),
    });

    // 2. Setup Email Transporter (USING YOUR .ENV VARIABLES)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 3. Vidhyora Premium HTML Template
    const htmlTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 40px 20px;">
      <div style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <div style="height: 4px; background-color: #2563eb; width: 100%;"></div>
        <div style="padding: 40px;">
          <h1 style="color: #2563eb; font-size: 24px; margin-top: 0; margin-bottom: 30px;">Vidhyora</h1>
          <h2 style="color: #0f172a; font-size: 20px; margin-bottom: 10px;">Email Verification</h2>
          <p style="color: #475569; font-size: 14px; line-height: 1.6;">A request has been made to verify your email for course enrollment. Please use the secure authorization code below to continue.</p>
          
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 30px 20px; text-align: center; margin: 30px 0;">
            <span style="font-size: 36px; font-weight: bold; letter-spacing: 12px; color: #0f172a; margin-left: 12px;">${otp}</span>
          </div>
          
          <div style="border-left: 3px solid #ef4444; padding-left: 15px; margin-top: 30px;">
            <p style="color: #ef4444; font-size: 11px; font-weight: bold; margin: 0 0 5px 0; text-transform: uppercase;">Security Notice</p>
            <p style="color: #64748b; font-size: 12px; margin: 0; line-height: 1.5;">This code expires in exactly 10 minutes. If you did not initiate this checkout attempt, please ignore this email.</p>
          </div>
        </div>
        <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
          <p style="color: #64748b; font-size: 10px; font-weight: bold; margin: 0 0 5px 0; text-transform: uppercase;">Designed & Developed by Mylavaram Naga Sai</p>
          <p style="color: #94a3b8; font-size: 10px; margin: 0;">© 2026 Vidhyora™. All rights reserved.</p>
        </div>
      </div>
    </div>
    `;

    await transporter.sendMail({
      from: `"Vidhyora Security" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "🔒 Vidhyora Enrollment OTP",
      html: htmlTemplate,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send OTP:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}