import React from 'react';
import Hero from './Hero';
import CategoryGrid from './CategoryGrid';
import FeaturedProducts from './FeaturedProducts';
import MeetTheMakers from './MeetTheMakers';
import SriLankaCraftMap from '../../components/common/SriLankaCraftMap';
import Features from './Features';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import SellerCTA from './SellerCTA';
import Newsletter from './Newsletter';

/**
 * Home Page Component
 * Main landing page for LankaCraft featuring warm, premium, boutique aesthetics.
 */
export default function Home() {
  return (
    <div className="bg-cream text-brandText selection:bg-terracotta selection:text-white">
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <MeetTheMakers />
      <SriLankaCraftMap />
      <Features />
      <HowItWorks />
      <Testimonials />
      <SellerCTA />
      <Newsletter />
    </div>
  );
}
