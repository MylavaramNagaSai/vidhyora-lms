<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:030712,50:1D4ED8,100:2172E3&height=195&section=header&text=VIDHYORA%20LMS&fontSize=40&fontColor=F8FAFC&fontAlignY=38&desc=Elite%20Tech%2C%20Applied%20AI%20%26%20Leadership%20Education%20Operating%20System&descSize=14&descAlignY=60&animation=fadeIn" width="100%" alt="Vidhyora LMS Animated Header" />

<br />

<a href="https://vidhyora-lms.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=15&duration=2700&pause=900&color=38BDF8&center=true&vCenter=true&width=800&lines=Next.js+16.2.12+%E2%80%A2+React+19.2+%E2%80%A2+99.9%25+TypeScript+(1.5MB)+%E2%80%A2+Tailwind+CSS+v4;LiveKit+WebRTC+Classes+%E2%80%A2+Bunny+Video+Streaming+%E2%80%A2+Drip-Feed+LMS+%26+DRM;38%2B+Admin+Operations+Modules+%E2%80%A2+28%2B+API+Routes+%E2%80%A2+Community+Hub+%26+Razorpay" alt="Animated Vidhyora Highlights" />
</a>

<br />

[![Live Platform](https://img.shields.io/badge/Live%20Platform-vidhyora--lms.vercel.app-2172E3?style=flat-square&logo=vercel&logoColor=F8FAFC&labelColor=030712)](https://vidhyora-lms.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.12-F8FAFC?style=flat-square&logo=nextdotjs&logoColor=F8FAFC&labelColor=030712)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react&logoColor=61DAFB&labelColor=030712)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-99.9%25-3178C6?style=flat-square&logo=typescript&logoColor=3178C6&labelColor=030712)](https://www.typescriptlang.org/)
[![LiveKit](https://img.shields.io/badge/LiveKit-WebRTC%202.21-38BDF8?style=flat-square&labelColor=030712)](https://livekit.io/)
[![Firebase](https://img.shields.io/badge/Firebase-12.16%20Cloud-F59E0B?style=flat-square&logo=firebase&logoColor=F59E0B&labelColor=030712)](https://firebase.google.com/)

<br /><br />

<a href="https://vidhyora-lms.vercel.app">
  <img src="./assets/vidhyora-showcase.svg" width="100%" alt="Vidhyora LMS Animated Developer and Platform Showcase" />
</a>

<br />

[Core Pillars](#core-platform-pillars) • [Curriculum Tracks](#specialized-curriculum--career-tracks) • [System Architecture](#live-system-architecture) • [Tech Stack](#verified-tech-stack) • [API & Admin Suite](#admin-os--api-surface) • [Local Setup](#local-development)

</div>

---

## Core Platform Pillars

<div align="center">
  <img src="./assets/vidhyora-pillars.svg" width="100%" alt="Vidhyora LMS 4-Pillar Animated Strip" />
</div>

<br />

**Vidhyora** is a full-stack Learning Management System (LMS), live classroom engine, moderated student community, and B2B corporate training platform engineered in **99.9% strict TypeScript (~1.5 MB)**. It combines public course discovery, OTP-protected Razorpay enrollments, LiveKit WebRTC live sessions, Bunny video streaming with DRM logging, verifiable credential issuance, and a **38-module administrative command center**.

### 1. Live Classrooms, Drip-Feed LMS & DRM Media
* **Real-Time LiveKit WebRTC:** Native classroom audio/video sessions powered by `@livekit/components-react` and server-signed access tokens (`/api/live-classes/token`), alongside Zoom onboarding (`/zoom-setup`).
* **Course Player & Media Pipeline:** Structured drip-feed course delivery (`app/portal/course/[id]`), Bunny video upload pipeline (`/api/bunny/upload-video`), Firebase Storage asset hosting, interactive exams (`/api/exams`), doubt resolution (`lms-doubts`), and DRM access auditing (`drm-logs`).
* **Verifiable Credentials:** Automated and manual certificate generation with unique credential IDs, expiry tracking, and a public verification portal (`/verify-certificate`).

### 2. Moderated Community Hub & Real-Time Wall of Wins
* **Multi-Room Social Learning:** Dedicated student (`app/portal/community`) and admin (`app/admin/dashboard/community`) interfaces supporting rooms (`RoomsSidebar`), live presence (`LiveUsersSidebar`), image/video/audio posts, scheduled publishing (`ScheduledQueueWidget`), moderation approvals (`ApprovalQueueWidget`), comments, reactions, and reposts.
* **Live Activity Stream (`lib/activityLogger.ts`):** Real-time Firestore `live_activity` telemetry pushing verified student milestones (`exam`, `enroll`, `cert`, `grad`) directly to the homepage Wall of Wins.

### 3. Enterprise Operations, Commerce & B2B Growth
* **OTP-Hardened Razorpay Checkout:** Multi-step checkout (`/checkout/[id]`) with email OTP verification (`/api/checkout/send-otp`, `/api/checkout/verify-otp`), Razorpay order creation & signature verification (`/api/razorpay/order`, `/api/razorpay/verify`), and automated welcome emails.
* **Corporate & Impact Modules:** Dedicated B2B lead CRM (`corporate_leads`), corporate training (`/corporate-training`), graduate hiring (`/hire-graduates`), instructor onboarding (`/become-instructor`), charity transparency portal with media & receipts (`/charity`), and automated email campaigns (`/api/send-campaign`).

---

## Specialized Curriculum & Career Tracks

| Track Domain | Dedicated Routes (`app/...`) | Focus Areas |
| :--- | :--- | :--- |
| **Applied RAG** | `/applied-rag/{citations, document-processing, embeddings, retrievers}` | Production retrieval pipelines, chunking, vector embeddings & grounded citations |
| **Mastery in AI & Gen AI** | `/gen-ai`, `/mastery-in-ai/{prompts, trends, updates}` | Prompt engineering, generative workflows, industry updates & applied AI systems |
| **Digital Marketing** | `/digital-marketing/{analytics, performance, seo, social}` | Growth analytics, paid performance funnels, technical SEO & social distribution |
| **Soft Skills & Leadership** | `/soft-skills/{communication, critical-thinking, leadership, teamwork}` | Executive communication, structured reasoning & cross-functional leadership |
| **Train the Trainer** | `/train-the-trainer/{activities, coaching, evaluation, facilitation}` | Workshop facilitation, learner coaching frameworks & cohort evaluation |

---

## Live System Architecture

<div align="center">
  <img src="./assets/vidhyora-architecture.svg" width="100%" alt="Vidhyora LMS Animated Cloud Architecture" />
</div>

<br />

### Repository Structure

~~~text
vidhyora-lms/
├── assets/
│   ├── vidhyora-showcase.svg          # Animated platform & developer bio showcase
│   ├── vidhyora-pillars.svg           # Animated 4-pillar capability strip
│   └── vidhyora-architecture.svg      # Animated full-stack cloud pipeline diagram
├── app/
│   ├── page.tsx / layout.tsx          # 16-section homepage, AnalyticsTracker & HideOnAdmin shell
│   ├── portal/                        # Student dashboard, CoursePlayer, NextLiveClass, Community Hub, resources
│   ├── admin/dashboard/               # 38+ enterprise operations, LMS, DRM, community, B2B & finance modules
│   ├── api/                           # 28+ REST, LiveKit token, Bunny upload, Razorpay, OTP & analytics routes
│   ├── applied-rag/ / gen-ai/ / mastery-in-ai/ / digital-marketing/ / soft-skills/ / train-the-trainer/
│   └── courses/ / cohorts/ / checkout/ / verify-certificate/ / corporate-training/ / charity/
├── components/
│   ├── admin/                         # Admin Header & Sidebar navigation shell
│   ├── courses/                       # CourseCard & LiveCourseCard UI modules
│   ├── home/                          # 22 homepage discovery, bento, social proof & conversion sections
│   └── layout/                        # Hero, Navbar, Footer, HideOnAdmin, GlobalBanner, AnalyticsTracker
├── lib/
│   ├── firebase.ts                    # Hot-reload-safe Firestore, Storage & Auth singletons
│   └── activityLogger.ts              # Real-time Wall of Wins event publisher (live_activity)
├── next.config.ts / vercel.json       # Firebase Storage image config & daily Vercel Cron analytics reset
└── package.json
~~~

---

## Verified Tech Stack

| Layer | Technology | Exact Version |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.2.12` |
| **UI Runtime** | React & React DOM | `19.2.4` |
| **Language** | TypeScript (Strict Mode) | `^5` (`99.9%` • `1.5 MB`) |
| **Styling** | Tailwind CSS + PostCSS + Autoprefixer | `^4.3.3` |
| **Live Video (WebRTC)** | LiveKit Client + React Components + Server SDK | `^2.21.0` / `^2.9.23` / `^2.17.0` |
| **Cloud & Auth** | Firebase SDK (Firestore, Storage, Auth) | `^12.16.0` |
| **Payments & Email** | Razorpay + Nodemailer | `^2.9.8` / `^9.0.3` |
| **Iconography** | Lucide React | `^1.28.0` |
| **Deployment & Cron** | Vercel Edge + Scheduled Cron (`30 18 * * *`) | [vidhyora-lms.vercel.app](https://vidhyora-lms.vercel.app) |

---

## Admin OS & API Surface

<details>
<summary><strong>38+ Admin Operations Modules (app/admin/dashboard/...)</strong></summary>

<br />

| Operations Group | Modules |
| :--- | :--- |
| **LMS & Delivery** | `lms`, `lms-media`, `lms-doubts`, `courses`, `cohorts`, `live-classes`, `masterclass`, `media-library`, `drm-logs`, `exams`, `certificates`, `skills`, `students`, `student-progress` |
| **Community & Engagement** | `community` (Approval & Scheduled Queues, Live Users, Rooms), `gamification`, `banners`, `popups`, `feedback`, `surveys`, `testimonials`, `helpdesk` |
| **Revenue, B2B & Growth** | `transactions`, `payouts`, `coupons`, `promoters`, `b2b-leads`, `business-requests`, `placements`, `instructor-apps`, `emails`, `seo-blog`, `charity` |
| **Platform & Integrations** | `live-analytics`, `rootshare-integration`, `system-health`, `settings` |

</details>

<details>
<summary><strong>28+ Next.js API Route Handlers (app/api/...)</strong></summary>

<br />

| Domain | Endpoints |
| :--- | :--- |
| **Auth, OTP & Access** | `/api/auth/me`, `/api/admin/send-otp`, `/api/admin/verify-otp`, `/api/otp/send`, `/api/otp/verify`, `/api/checkout/send-otp`, `/api/checkout/verify-otp`, `/api/verify-access`, `/api/lms-access` |
| **Live Video & Media** | `/api/live-classes/token` (LiveKit), `/api/bunny/upload-video` (Bunny Stream) |
| **Payments & Mail** | `/api/razorpay/order`, `/api/razorpay/verify`, `/api/checkout/welcome-email`, `/api/send-campaign`, `/api/send-corporate-email` |
| **LMS & Content CRUD** | `/api/courses`, `/api/cohorts`, `/api/exams`, `/api/certificates`, `/api/skills`, `/api/banners`, `/api/popups`, `/api/testimonials`, `/api/charity` |
| **Analytics & Cron** | `/api/analytics/track`, `/api/analytics/leave`, `/api/corn/reset-analytics` |

</details>

---

## Local Development

<details>
<summary><strong>Clone, Configure Environment & Run Locally</strong></summary>

<br />

~~~bash
# 1. Clone and install dependencies
git clone https://github.com/MylavaramNagaSai/vidhyora-lms.git
cd vidhyora-lms
npm install

# 2. Configure .env.local (Firebase, LiveKit, Bunny Stream, Razorpay & SMTP keys)
# NEXT_PUBLIC_FIREBASE_API_KEY / AUTH_DOMAIN / PROJECT_ID / STORAGE_BUCKET / MESSAGING_SENDER_ID / APP_ID / MEASUREMENT_ID
# LIVEKIT_API_KEY / LIVEKIT_API_SECRET / NEXT_PUBLIC_LIVEKIT_URL
# RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET / BUNNY_API_KEY / SMTP credentials

# 3. Start Next.js 16 dev server (http://localhost:3000)
npm run dev

# 4. Production lint & build check
npm run lint && npm run build
~~~

</details>

---

<div align="center">

**Architected & Engineered by [Mylavaram Naga Sai](https://github.com/MylavaramNagaSai)**

[Visit Live Platform](https://vidhyora-lms.vercel.app)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2172E3,50:1D4ED8,100:030712&height=95&section=footer" width="100%" alt="Animated Wave Footer" />

</div>
