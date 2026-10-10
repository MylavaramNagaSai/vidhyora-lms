"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';

// --- Premium Icons ---
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <polyline points="9 12 11 14 15 10"></polyline>
  </svg>
);

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [course, setCourse] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Funnel Flow: 1: Details -> 2: OTP Verification -> 3: Mobile & Payment -> 4: Success
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [redirectTimer, setRedirectTimer] = useState(5); // 5-second timer for Step 4

  // Student Input State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [mobile, setMobile] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch('/api/courses');
        const allCourses = await res.json();
        const found = allCourses.find((c: any) => c.id === courseId);
        if (found) setCourse(found);
      } catch (error) {
        console.error('Failed to load course', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourse();
  }, [courseId]);

  // --- 5-SECOND REDIRECT TIMER ---
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 4 && redirectTimer > 0) {
      timer = setTimeout(() => {
        setRedirectTimer((prev) => prev - 1);
      }, 1000);
    } else if (step === 4 && redirectTimer === 0) {
      // Pass the email to the login page via URL parameters
      router.push(`/login?email=${encodeURIComponent(email)}`);
    }
    return () => clearTimeout(timer);
  }, [step, redirectTimer, router, email]);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const res = await fetch('/api/checkout/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStep(2);
      } else {
        alert("Failed to send OTP. Please check your email address and try again.");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const res = await fetch('/api/checkout/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      if (res.ok) {
        setStep(3);
      } else {
        alert("Invalid or expired OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      alert("Verification failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRazorpayPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!window.Razorpay) {
      alert('Razorpay SDK failed to load. Please check your internet connection.');
      return;
    }

    setIsProcessing(true);

    try {
      const targetTime = course.rightNowValidUntil ? new Date(course.rightNowValidUntil).getTime() : 0;
      const isFlashSaleActive = targetTime - Date.now() > 0;
      const finalPrice = isFlashSaleActive ? course.rightNowPrice : course.price;

      const orderRes = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalPrice,
          currency: 'INR',
          receipt: `rcpt_${course.id.slice(0, 6)}_${Date.now()}`,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error || 'Order creation failed');

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Vidhyora',
        description: `Ignite Brilliance • ${course.title}`, 
        order_id: orderData.orderId,
        prefill: {
          name: name,
          email: email,
          contact: mobile,
        },
        theme: {
          color: '#2563EB',
        },
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                studentData: {
                  name,
                  email,
                  mobile,
                  courseTitle: course.title,
                  courseId: course.id,
                },
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.success) {
              
              fetch('/api/checkout/welcome-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, name, courseTitle: course.title }),
              }).catch(err => console.error("Welcome email failed silently:", err));

              // Move to Success Screen (Timer starts automatically)
              setStep(4);
              
            } else {
              alert(verifyData.error || 'Payment verification failed.');
            }
          } catch (err) {
            console.error('Post-payment error:', err);
            alert('Encountered an issue verifying your enrollment.');
          } finally {
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (error: any) {
      console.error('Payment checkout initiation failed:', error);
      alert(error.message || 'Failed to initiate payment.');
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!course) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 font-bold">Course not found.</div>;
  }

  const targetTime = course.rightNowValidUntil ? new Date(course.rightNowValidUntil).getTime() : 0;
  const isFlashSaleActive = targetTime - Date.now() > 0;
  const displayPrice = isFlashSaleActive ? course.rightNowPrice : course.price;

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload"/>

      <main className="min-h-screen bg-slate-50 relative overflow-hidden py-12 md:py-24">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 relative z-10">
          {step < 4 && (
            <Link className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm mb-8 transition-colors" href={`/courses/${course.id}`}>
              <ArrowLeftIcon/> Back to Course
            </Link>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            <div className="lg:col-span-7">
              {step < 4 && (
                <div className="flex items-center gap-2 mb-8">
                  <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 1 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                  <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                  <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                </div>
              )}

              <div className="bg-white border border-slate-200 rounded-[2rem] shadow-xl shadow-slate-200/40 p-8 sm:p-10 relative overflow-hidden min-h-[420px] flex flex-col justify-center">
                
                {/* STEP 1: NAME & EMAIL */}
                {step === 1 && (
                  <form onSubmit={handleSendOTP} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="mb-8">
                      <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Your Details</h2>
                      <p className="text-slate-500 font-medium text-sm">Please enter your legal name as it should appear on your course credential.</p>
                    </div>

                    <div className="space-y-5 mb-8">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Legal Name</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-bold text-slate-900 bg-slate-50 focus:bg-white transition-all"
                          placeholder="e.g. Rahul Sharma"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address (LMS Identity)</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-bold text-slate-900 bg-slate-50 focus:bg-white transition-all"
                          placeholder="rahul@example.com"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-blue-600/20 disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? 'Sending Code...' : 'Send Verification OTP'}
                    </button>
                  </form>
                )}

                {/* STEP 2: VERIFY OTP */}
                {step === 2 && (
                  <form onSubmit={handleVerifyOTP} className="animate-in fade-in slide-in-from-right-8 duration-500">
                    <div className="mb-8">
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100">
                        <LockIcon/>
                      </div>
                      <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Verify Email</h2>
                      <p className="text-slate-500 font-medium text-sm">We sent a 4-digit code to <strong className="text-slate-900">{email}</strong>.</p>
                    </div>

                    <div className="mb-8">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">4-Digit Security Code</label>
                      <input
                        type="text"
                        maxLength={4}
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-black text-slate-900 text-3xl tracking-[1em] text-center bg-slate-50 focus:bg-white transition-all"
                        placeholder="••••"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing || otp.length < 4}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-blue-600/20 disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? 'Verifying...' : 'Verify & Continue'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-full text-slate-500 hover:text-slate-900 font-bold text-sm mt-6 transition-colors"
                    >
                      Change Email Address
                    </button>
                  </form>
                )}

                {/* STEP 3: MOBILE & RAZORPAY CHECKOUT */}
                {step === 3 && (
                  <form onSubmit={handleRazorpayPayment} className="animate-in fade-in slide-in-from-right-8 duration-500">
                    <div className="mb-8">
                      <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100">
                        <ShieldCheckIcon/>
                      </div>
                      <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Final Step</h2>
                      <p className="text-slate-500 font-medium text-sm">Enter your phone number and complete payment via Razorpay for instant LMS provisioning.</p>
                    </div>

                    <div className="mb-8">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Mobile Contact</label>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none font-bold text-slate-900 bg-slate-50 focus:bg-white transition-all"
                        placeholder="+91 9876543210"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-slate-900/20 disabled:opacity-70 flex items-center justify-center"
                    >
                      {isProcessing ? 'Initiating Razorpay...' : `Pay ₹${displayPrice} with Razorpay`}
                    </button>
                  </form>
                )}

                {/* STEP 4: SUCCESS CONFIRMATION & REDIRECT */}
                {step === 4 && (
                  <div className="text-center py-6 animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-xl shadow-emerald-100">
                      <CheckCircleIcon/>
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Payment Successful!</h2>
                    
                    {/* Payment Acknowledgement Box */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-6 max-w-sm mx-auto text-left">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Payment Acknowledgement</p>
                      <p className="text-sm text-slate-600 font-medium">A detailed receipt and course enrollment confirmation has been securely sent to:</p>
                      <p className="text-sm font-bold text-slate-900 mt-2">{email}</p>
                    </div>

                    {/* Progress Bar & Timer */}
                    <p className="text-slate-500 font-medium text-sm mb-4">
                      Redirecting you to the secure LMS login in <span className="font-bold text-blue-600">{redirectTimer}</span> seconds...
                    </p>
                    <div className="w-full max-w-xs mx-auto bg-slate-100 h-1.5 rounded-full overflow-hidden mb-6">
                      <div 
                        className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-linear"
                        style={{ width: `${((5 - redirectTimer) / 5) * 100}%` }}
                      ></div>
                    </div>

                    <button 
                      onClick={() => router.push(`/login?email=${encodeURIComponent(email)}`)} 
                      className="inline-flex items-center justify-center bg-slate-900 hover:bg-blue-600 text-white px-8 py-3.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-slate-900/20"
                    >
                      Skip wait and go to Login &rarr;
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-[2rem] p-8 sticky top-12 shadow-sm">
                <h3 className="text-lg font-black text-slate-900 mb-6">Order Summary</h3>

                <div className="flex gap-4 mb-6 pb-6 border-b border-slate-100">
                  {course.imageUrl && (
                    <img src={course.imageUrl} alt={course.title} className="w-20 h-20 object-cover rounded-xl border border-slate-100 shrink-0" />
                  )}
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold text-slate-900 leading-tight mb-2 line-clamp-2">{course.title}</h4>
                    <div>
                      <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
                        {course.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 text-sm font-medium text-slate-600 mb-6 pb-6 border-b border-slate-100">
                  <div className="flex justify-between items-center">
                    <span>Base Tuition</span>
                    <span className="text-slate-900 font-bold">₹{course.price}</span>
                  </div>
                  {isFlashSaleActive && course.price > course.rightNowPrice && (
                    <div className="flex justify-between items-center text-emerald-600 font-bold">
                      <span>Promotional Discount</span>
                      <span>- ₹{course.price - course.rightNowPrice}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span>Platform Setup</span>
                    <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded text-xs uppercase tracking-wider">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <span className="text-slate-500 font-bold text-sm">Total Payable</span>
                  <span className="text-3xl font-black text-slate-900 tracking-tight">₹{displayPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}