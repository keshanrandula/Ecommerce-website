import React from 'react';
import useSeo from '../../hooks/useSeo';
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
  useSeo(
    'Authentic Sri Lankan Handmade Crafts & Ceylon Tea',
    'Shop authentic Sri Lankan handmade crafts directly from verified village artisans. Dumbara weaving, Ambalangoda masks, Pilimathalawa brass, Kelaniya pottery, and Ceylon tea.'
  );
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
