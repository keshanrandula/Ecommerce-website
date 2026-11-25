import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ArtisanBanner() {
  return (
    <section className="py-16 bg-lanka-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-lanka-dark rounded-3xl p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-xl border border-lanka-darker">
          {/* Subtle Watermark Lotus/Craft Motif */}
          <div className="absolute -right-10 -bottom-10 w-96 h-96 opacity-10 pointer-events-none text-white">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 2C12 2 8 6 8 11C8 14.5 10 17 12 19C14 17 16 14.5 16 11C16 6 12 2 12 2Z"/>
              <path d="M6 12C6 12 3 15 5 18C7 20 10 19 12 19C10 17 8 14.5 6 12Z"/>
              <path d="M18 12C18 12 21 15 19 18C17 20 14 19 12 19C14 17 16 14.5 18 12Z"/>
            </svg>
          </div>

          <div className="relative z-10 max-w-xl space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-gold block">
              Direct Artisan Empowerment
            </span>

            <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight leading-tight">
              Are you an artisan? <br />
              <span className="text-[#f4efe4] italic">Sell your craft to the world.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#d5d0c4] leading-relaxed">
              Join our island-wide maker network. Get verified, access international shipping, receive fair export prices, and preserve your village's heritage.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-lanka-rust hover:bg-lanka-rustHover text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow transition"
              >
                <span>Apply as Master Artisan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/docs/proposal.md"
                className="text-xs font-bold text-white/80 hover:text-white underline underline-offset-4"
              >
                Learn about Seller Benefits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
