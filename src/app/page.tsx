// app/page.tsx or pages/index.tsx depending on your Next.js structure
'use client';

import Hero from '@/components/sections/Hero';
import ProofStrip from '@/components/sections/ProofStrip';
import PortfolioPreview from '@/components/sections/PortfolioPreview';
import ConsultancyThesis from '@/components/sections/ConsultancyThesis';
import Services from '@/components/sections/Services';
import ProcessTimeline from '@/components/sections/ProcessTimeline';
import FounderPreview from '@/components/sections/FounderPreview';
import TestimonialSlider from '@/components/sections/TestimonialSlider';
import CTA from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-brand-beige text-brand-charcoal font-sans">
      <Hero />
      <ProofStrip />
      <PortfolioPreview />
      <ConsultancyThesis />
      <Services />
      <ProcessTimeline />
      <FounderPreview />
      <TestimonialSlider />
      <CTA />
    </main>
  );
}
