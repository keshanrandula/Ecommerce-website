import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import CraftChatbot from '../common/CraftChatbot';

/**
 * MainLayout Component
 * Wraps customer-facing storefront views with the sticky Navbar and Footer
 */
export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-brandText selection:bg-terracotta selection:text-white pb-16 md:pb-0">
      {/* Sticky Accessible Navbar */}
      <Navbar />

      {/* Main Page Body (Outlet) */}
      <main id="main-content" className="flex-1 w-full focus:outline-none" tabIndex={-1}>
        <Outlet />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Mobile Sticky Bottom Navigation */}
      <MobileBottomNav />

      {/* Floating Heritage AI Concierge */}
      <CraftChatbot />
    </div>
  );
}
