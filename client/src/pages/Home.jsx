import React from 'react';
import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import CuratedMasterpieces from '../components/home/CuratedMasterpieces';
import ArtisanStory from '../components/home/ArtisanStory';
import PromiseSection from '../components/home/PromiseSection';
import ProcessSteps from '../components/home/ProcessSteps';
import Testimonials from '../components/home/Testimonials';
import ArtisanBanner from '../components/home/ArtisanBanner';
import Newsletter from '../components/home/Newsletter';

export default function Home() {
  return (
    <div className="bg-lanka-sand text-gray-900 selection:bg-lanka-rust selection:text-white">
      {/* 1. Hero with 4-Column Trust Strip */}
      <Hero />

      {/* 2. Explore Heritage Crafts */}
      <CategoryGrid />

      {/* 3. Curated Masterpieces with Tab Filters & Add to Cart */}
      <CuratedMasterpieces />

      {/* 4. Bridging Ancestral Hands to the Modern World (3 Artisans) */}
      <ArtisanStory />

      {/* 5. The LankaCraft Promise (4 Pillars) */}
      <PromiseSection />

      {/* 6. Connecting You to Village Studios in 3 Steps */}
      <ProcessSteps />

      {/* 7. Cherished Across the Globe (Customer Testimonials) */}
      <Testimonials />

      {/* 8. Are you an artisan? CTA Banner */}
      <ArtisanBanner />

      {/* 9. Join the LankaCraft Gazette (Newsletter) */}
      <Newsletter />
    </div>
  );
}
