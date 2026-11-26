import React from 'react';
import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import FeaturedProducts from '../components/home/FeaturedProducts';
import MeetTheMakers from '../components/home/MeetTheMakers';
import Features from '../components/home/Features';
import HowItWorks from '../components/home/HowItWorks';
import Testimonials from '../components/home/Testimonials';
import SellerCTA from '../components/home/SellerCTA';
import Newsletter from '../components/home/Newsletter';

/**
 * Home Page Component
 * Main landing page for LankaCraft featuring warm, premium, boutique aesthetics.
 * 
 * Flow:
 * 1. Hero with dark workshop atmosphere & 4-pillar trust strip
 * 2. CategoryGrid: 6 core Sri Lankan craft disciplines
 * 3. FeaturedProducts: Curated masterpieces with filter tabs
 * 4. MeetTheMakers: 4 master artisans & living craft heritage
 * 5. Features: The LankaCraft Promise (4 ethical value pillars)
 * 6. HowItWorks: Connecting You to Village Studios in 3 Steps
 * 7. Testimonials: Cherished Across the Globe (Collector reviews)
 * 8. SellerCTA: "Are you an artisan? Sell your craft to the world."
 * 9. Newsletter: Join the LankaCraft Gazette
 */
export default function Home() {
  return (
    <div className="bg-cream text-brandText selection:bg-terracotta selection:text-white">
      {/* 1. Hero Section & Trust Strip */}
      <Hero />

      {/* 2. Explore Heritage Crafts */}
      <CategoryGrid />

      {/* 3. Curated Masterpieces (Product Grid) */}
      <FeaturedProducts />

      {/* 4. Meet The Makers (Master Artisans) */}
      <MeetTheMakers />

      {/* 5. The LankaCraft Promise */}
      <Features />

      {/* 6. Connecting You to Village Studios in 3 Steps */}
      <HowItWorks />

      {/* 7. Collector Testimonials */}
      <Testimonials />

      {/* 8. Artisan Seller CTA Banner */}
      <SellerCTA />

      {/* 9. LankaCraft Gazette Newsletter */}
      <Newsletter />
    </div>
  );
}
