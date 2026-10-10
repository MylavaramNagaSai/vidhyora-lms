import React from 'react';

// --- LAYOUT & POPUPS ---
import Hero from '@/components/layout/Hero';
import HomePopup from '@/components/home/HomePopup';

// --- CORE DISCOVERY ---
import CentralCourseHub from '@/components/home/CentralCourseHub';
import TrustedBy from '@/components/home/TrustedBy';
import PublicCommunityPreview from '@/components/home/PublicCommunityPreview';
import UpcomingCohorts from '@/components/UpcomingCohorts';
import AudienceSplitSection from '@/components/home/AudienceSplitSection';

// --- COMMUNITY & VALUE ---
import CommunitySection from '@/components/home/CommunitySection';
import CharitySection from '@/components/home/CharitySection';
import BenefitsAndRules from '@/components/home/BenefitsAndRules';
import ValueProp from '@/components/home/ValueProp';

// --- SOCIAL PROOF & BUSINESS ---
import BusinessSection from '@/components/home/BusinessSection';
import InstructorSection from '@/components/home/InstructorSection';
import SecurePayments from '@/components/home/SecurePayments';
import Testimonials from '@/components/home/Testimonials';

// --- CLOSING ---
import FAQSection from '@/components/home/FAQSection';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <main className="w-full bg-white overflow-hidden selection:bg-blue-200">
      {/* 
        HomePopup is a fixed/absolute overlay, 
        so it's best placed at the top of the DOM tree 
      */}
      <HomePopup />
      
      {/* 1. Hero & Initial Hook */}
      <Hero />
      
      {/* 2. Primary Course Discovery */}
      <CentralCourseHub />
      <TrustedBy />
      
      {/* 3. Community & Live Events */}
      <PublicCommunityPreview />
      <UpcomingCohorts />
      
      {/* 4. Audience Routing */}
      <AudienceSplitSection />
      
      {/* 5. Values & Culture */}
      <CommunitySection />
      <CharitySection />
      <BenefitsAndRules />
      <ValueProp />
      
      {/* 6. Authority & Trust */}
      <BusinessSection />
      <InstructorSection />
      <SecurePayments />
      <Testimonials />
      
      {/* 7. Final Conversion */}
      <FAQSection />
      <CTASection />
      
    </main>
  );
}