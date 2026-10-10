import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { email, name, courseTitle } = await req.json();

    // Setup Email Transporter (USING YOUR .ENV VARIABLES)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const htmlTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 40px 20px;">
      <div style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <div style="height: 4px; background-color: #10b981; width: 100%;"></div>
        <div style="padding: 40px;">
          <h1 style="color: #2563eb; font-size: 24px; margin-top: 0; margin-bottom: 20px;">Vidhyora</h1>
          <h2 style="color: #0f172a; font-size: 20px;">Welcome to the Platform, ${name}! 🎉</h2>
          <p style="color: #475569; font-size: 14px; line-height: 1.6;">Thank you for your purchase. We are thrilled to have you onboard. Your LMS account has been successfully provisioned and you now have full access to:</p>
          
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px; margin: 25px 0;">
            <strong style="color: #0f172a; font-size: 16px;">${courseTitle}</strong>
          </div>
          
          <p style="color: #475569; font-size: 14px; line-height: 1.6;">You can log in to your dashboard at any time using this email address (${email}).</p>
          
          <a href="https://vidhyora.com/login" style="display: inline-block; background-color: #2563eb; color: white; text-decoration: none; padding: 14px 28px; border-radius: 6px; font-weight: bold; font-size: 14px; margin-top: 20px;">Access My Dashboard</a>
        </div>
        <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
          <p style="color: #64748b; font-size: 10px; font-weight: bold; margin: 0 0 5px 0; text-transform: uppercase;">Designed & Developed by Mylavaram Naga Sai</p>
          <p style="color: #94a3b8; font-size: 10px; margin: 0;">© 2026 Vidhyora™. All rights reserved.</p>
        </div>
      </div>
    </div>
    `;

    await transporter.sendMail({
      from: `"Vidhyora" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "🎉 Welcome to Vidhyora! Your course is ready.",
      html: htmlTemplate,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send welcome email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}